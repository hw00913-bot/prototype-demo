#!/usr/bin/env python3
"""Confirm the 02 project's actual local entry before generating its scaffold."""

from __future__ import annotations

import argparse
from contextlib import contextmanager
from datetime import datetime, timezone
import fcntl
import hashlib
import json
import os
from pathlib import Path
import stat
import tempfile
from uuid import uuid4


SCHEMA = "02-startup-path-approval@1"
PROJECT_RECEIPT = Path("runtime/startup-path-approval.json")
INITIALIZATION_RECEIPT = Path("runtime/.startup-initialization.json")
WORKFLOW_CONFIG = Path("config/workflow.json")
PROJECT_CONFIG = Path("config/project.json")
MARKER = "startupPathApprovalRequired"
PENDING = {"tbd", "todo", "draft", "待定", "待补充", "待确认", "未确认", "尚未确认"}


def _digest(value):
    canonical = json.dumps(value, sort_keys=True, ensure_ascii=False, separators=(",", ":"))
    return hashlib.sha256(canonical.encode("utf-8")).hexdigest()


def _actual_path(value):
    path = Path(value).expanduser()
    if not path.is_absolute() or path.resolve() != path:
        raise ValueError("使用实际绝对路径，路径各级须为普通目录")
    return path


def _profile(value):
    if value in (None, "", "static"):
        return "static"
    if value in ("ant-admin", "ant-admin@1"):
        return "ant-admin@1"
    raise ValueError(f"不支持的页面骨架：{value}")


def _contents(root):
    if not root.exists():
        return {}
    if not root.is_dir():
        raise ValueError("确认的原型根须为目录")
    contents = {}
    for path in sorted(root.rglob("*")):
        name = path.relative_to(root).as_posix()
        if path.is_symlink() or not (path.is_dir() or path.is_file()):
            raise ValueError(f"目标现有内容包含软链接或非常规文件：{name}")
        if path.is_file():
            digest = hashlib.sha256()
            with path.open("rb") as handle:
                for chunk in iter(lambda: handle.read(1024 * 1024), b""):
                    digest.update(chunk)
            contents[name] = digest.hexdigest()
        else:
            contents[name] = None
    return contents


def _proposal(root, ui_profile, contents):
    return {
        "project": str(root), "output": str(root), "entry": str(root / "index.html"),
        "uiProfile": _profile(ui_profile), "existing": "preserve" if contents else "empty",
        "contentsSha256": _digest(contents),
    }


def plan(target, ui_profile=None):
    root = _actual_path(target)
    contents = _contents(root)
    return {**_proposal(root, ui_profile, contents), "existingEntries": len(contents)}


def _approval_digest(approval):
    return _digest({key: value for key, value in approval.items() if key != "sha256"})


def read_approval(path):
    path = _actual_path(path)
    if not path.is_file():
        raise ValueError(f"缺少 S0 路径确认回执：{path}")
    approval = json.loads(path.read_text(encoding="utf-8"))
    if (
        not isinstance(approval, dict) or approval.get("schema") != SCHEMA
        or approval.get("sha256") != _approval_digest(approval)
    ):
        raise ValueError("S0 路径确认回执内容或摘要不符")
    return approval


def _write_json(path, value, *, new=False):
    path.parent.mkdir(parents=True, exist_ok=True)
    descriptor, temporary = tempfile.mkstemp(prefix=".02-s0-", dir=path.parent)
    try:
        with os.fdopen(descriptor, "w", encoding="utf-8") as stream:
            if not new:
                os.fchmod(stream.fileno(), stat.S_IMODE(path.stat().st_mode))
            stream.write(json.dumps(value, ensure_ascii=False, indent=2) + "\n")
            stream.flush()
            os.fsync(stream.fileno())
        if new:
            os.link(temporary, path)
        else:
            os.replace(temporary, path)
    finally:
        Path(temporary).unlink(missing_ok=True)


def confirm(target, record, existing, by, evidence, ui_profile=None):
    root = _actual_path(target)
    record = _actual_path(record)
    if record.is_relative_to(root):
        raise ValueError("确认回执应保存在拟创建的原型根目录之外")
    by, evidence = by.strip(), evidence.strip()
    if not by or by.casefold() in PENDING or len(evidence) < 6 or evidence.casefold() in PENDING:
        raise ValueError("须登记实际确认人和可追溯的用户路径确认依据")
    proposed = _proposal(root, ui_profile, _contents(root))
    if proposed["existing"] != existing:
        raise ValueError(f"目标内容要求 --existing {proposed['existing']}，请先确认已有成果处置")
    confirmed = {**proposed, "schema": SCHEMA, "approvedBy": by, "evidence": evidence}
    approval = {
        **confirmed, "id": uuid4().hex,
        "approvedAt": datetime.now(timezone.utc).isoformat(timespec="seconds"),
    }
    approval["sha256"] = _approval_digest(approval)
    try:
        _write_json(record, approval, new=True)
    except FileExistsError:
        former = read_approval(record)
        if any(former.get(key) != value for key, value in confirmed.items()):
            raise ValueError("回执已有其他决定，请使用新的回执文件") from None
        return former
    return approval


def load_for_scaffold(record, target, ui_profile=None):
    if record is None:
        raise ValueError("先确认原型根、最终 index.html 及已有成果处置，再向脚手架提供 --s0-record")
    root = _actual_path(target)
    approval = read_approval(record)
    expected = _proposal(root, ui_profile, _contents(root))
    if any(approval.get(key) != value for key, value in expected.items()):
        raise ValueError("脚手架目标、入口、页面骨架或已有内容与 S0 确认不一致，请重新确认")
    return approval


def _read_object(path):
    path = _actual_path(path)
    value = json.loads(path.read_text(encoding="utf-8"))
    if not isinstance(value, dict):
        raise ValueError(f"项目配置内容无效：{path}")
    return value


def initialization_pending(target):
    path = target / INITIALIZATION_RECEIPT
    return path.exists() or path.is_symlink()


def resume_initialization(target, request, record):
    """Recover the same authorized startup after tool-owned files changed."""
    root = _actual_path(target)
    if not initialization_pending(root):
        raise ValueError("初始化状态已变化，请重新检查工作区")
    state = _read_object(root / INITIALIZATION_RECEIPT)
    if state.get("requestSha256") != _digest(request):
        raise ValueError("项目初始化尚未完成；请用相同目标和操作参数重试原命令")
    project_record = root / PROJECT_RECEIPT
    if project_record.exists() or project_record.is_symlink():
        approval = read_approval(project_record)
        if record is not None and read_approval(record) != approval:
            raise ValueError("请重试原 S0 路径确认回执")
    elif record is not None:
        approval = read_approval(record)
    else:
        raise ValueError("请用原命令的 --s0-record 继续未完成的初始化")
    if (approval["sha256"] != state.get("approvalSha256") or approval.get("project") != str(root)
            or approval.get("output") != str(root) or approval.get("entry") != str(root / "index.html")):
        raise ValueError("项目初始化记录与 S0 路径确认不一致")
    return approval


@contextmanager
def prepare_initialization(target, approval, request):
    """Reserve this project and keep a durable stop condition until the work succeeds."""
    root = _actual_path(target)
    journal = _actual_path(root / INITIALIZATION_RECEIPT)
    expected = {"requestSha256": _digest(request), "approvalSha256": approval["sha256"]}
    if not initialization_pending(root):
        _write_json(journal, expected, new=True)
    with journal.open("r", encoding="utf-8") as handle:
        try:
            fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError as error:
            raise ValueError("同一项目已有初始化在执行") from error
        if json.load(handle) != expected or not os.path.samestat(os.fstat(handle.fileno()), journal.stat()):
            raise ValueError("项目初始化已由另一项操作登记或结束")
        receipt = _actual_path(root / PROJECT_RECEIPT)
        if not receipt.exists():
            _write_json(receipt, approval, new=True)
        elif read_approval(receipt) != approval:
            raise ValueError("项目已有不同的 S0 路径确认")
        yield


def check_project_approval(target, workflow=None, *, _completing=False):
    """Validate a new project's binding, or return None for an unmarked historical project."""
    root = _actual_path(target)
    if not _completing and initialization_pending(root):
        raise ValueError("项目初始化尚未完成；请修正报错并重试原脚手架命令")
    workflow = _read_object(root / WORKFLOW_CONFIG) if workflow is None else workflow
    path = root / PROJECT_RECEIPT
    marked = MARKER in workflow
    iteration = workflow.get("currentIteration")
    bound = isinstance(iteration, dict) and "approvedStartupPathsSha256" in iteration
    if not marked and not bound and not path.exists() and not path.is_symlink():
        return None
    if workflow.get(MARKER) is not True:
        raise ValueError("项目缺少有效的 S0 路径确认标记，请核对原初始化配置")
    approval = read_approval(path)
    if bound and iteration["approvedStartupPathsSha256"] != approval["sha256"]:
        raise ValueError("当前 S0 回执与 S2 计划审批绑定的摘要不符")
    configured_profile = _read_object(root / PROJECT_CONFIG).get("uiProfile", "static")
    if configured_profile not in ("static", "ant-admin@1"):
        raise ValueError("项目页面骨架必须使用登记的版本名称")
    expected = {
        "project": str(root), "output": str(root), "entry": str(root / "index.html"),
        "uiProfile": configured_profile,
    }
    entry = root / "index.html"
    if workflow.get("entry") != entry.name or any(approval.get(key) != value for key, value in expected.items()):
        raise ValueError("当前原型根、最终入口或页面骨架与 S0 确认不一致")
    if not entry.is_file() or entry.resolve() != entry:
        raise ValueError("已确认的原型入口须为项目内可直接打开的普通 index.html")
    return approval


def persist_approval(target, approval):
    root = _actual_path(target)
    workflow_path = root / WORKFLOW_CONFIG
    workflow = _read_object(workflow_path)
    receipt_path = _actual_path(root / PROJECT_RECEIPT)
    if receipt_path.exists() and read_approval(receipt_path) != approval:
        raise ValueError("项目已有不同的 S0 确认，请沿用项目原启动路径")
    if not receipt_path.exists():
        _write_json(receipt_path, approval, new=True)
    workflow[MARKER] = True
    check_project_approval(root, workflow, _completing=True)
    _write_json(workflow_path, workflow)
    (root / INITIALIZATION_RECEIPT).unlink(missing_ok=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="action", required=True)
    preview = commands.add_parser("plan", help="preview the actual entry and current contents")
    approve = commands.add_parser("confirm", help="write the user's S0 path approval before scaffold")
    for command in (preview, approve):
        command.add_argument("target", type=Path)
        command.add_argument("--ui-profile", choices=("static", "ant-admin"), default="static")
    approve.add_argument("--record", required=True, type=Path)
    approve.add_argument("--existing", required=True, choices=("empty", "preserve"))
    approve.add_argument("--by", required=True)
    approve.add_argument("--evidence", required=True)
    args = parser.parse_args()
    try:
        value = plan(args.target, args.ui_profile) if args.action == "plan" else confirm(
            args.target, args.record, args.existing, args.by, args.evidence, args.ui_profile,
        )
    except (OSError, ValueError) as error:
        parser.exit(1, f"- ERROR: {error}\n")
    print(json.dumps(value, ensure_ascii=False, indent=2))
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

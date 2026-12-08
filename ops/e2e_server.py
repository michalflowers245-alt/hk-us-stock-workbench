from __future__ import annotations

import os
from pathlib import Path
import sys
import tempfile

import uvicorn


ROOT = Path(__file__).resolve().parents[1]
BACKEND = ROOT / "backend"
sys.path.insert(0, str(BACKEND))


def main() -> None:
    port = int(os.environ.get("HKUS_E2E_API_PORT", "18740"))
    with tempfile.TemporaryDirectory(prefix="hk-us-stock-workbench-e2e-") as directory:
        temp_dir = Path(directory)
        os.environ.update({
            "HKUS_HOST": "127.0.0.1",
            "HKUS_PORT": str(port),
            "HKUS_DATA_MODE": "DEMO",
            "HKUS_DATABASE": str(temp_dir / "market.sqlite3"),
            "PYTHON_KEYRING_BACKEND": "keyring.backends.null.Keyring",
        })

        from app.services import futu_realtime
        futu_realtime.DATA_DIR = temp_dir
        futu_realtime.CLIENT_FILE = temp_dir / "futu-client.json"
        futu_realtime.PENDING_FILE = temp_dir / "futu-oauth-pending.json"

        from app.main import app
        uvicorn.run(app, host="127.0.0.1", port=port, log_level="warning")


if __name__ == "__main__":
    main()

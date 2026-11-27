"""Register one private learning code using an administrator's Google Cloud CLI session."""
import json
import secrets
import subprocess
import urllib.request

code = secrets.token_hex(16)
token = subprocess.check_output(["gcloud", "auth", "print-access-token"], text=True).strip()
url = "https://ai30-eba46-default-rtdb.asia-southeast1.firebasedatabase.app"
request = urllib.request.Request(f"{url}/ai30/access/{code}.json", method="PUT",
    data=json.dumps(True).encode(), headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"})
with urllib.request.urlopen(request, timeout=25) as response:
    assert json.load(response) is True
print(code)

import subprocess

out = subprocess.check_output('netstat -ano | findstr :8000', shell=True).decode()
pids = [int(l.split()[-1]) for l in out.strip().split('\n') if l.strip()]
for p in set(pids):
    if p != 0:
        print(f"Killing PID {p}")
        subprocess.call(['taskkill', '/F', '/T', '/PID', str(p)])

"""Generate the two application secrets outside the Git checkout, without printing them."""
import argparse
import json
from pathlib import Path
import secrets
import string

REPO = Path(__file__).resolve().parents[1]


def prepare(output):
    output = Path(output).resolve()
    if output.is_relative_to(REPO):
        raise ValueError('环境变量文件必须放在 Git 仓库以外。')
    if output.exists():
        values = json.loads(output.read_text(encoding='utf-8-sig'))
    else:
        values = {
            'APP_SECRET': secrets.token_hex(32),
            'ADMIN_PASSWORD': ''.join(secrets.choice(string.ascii_letters + string.digits) for _ in range(10)),
        }
    if not isinstance(values, dict) or not isinstance(values.get('APP_SECRET'), str) or len(values['APP_SECRET']) < 32:
        raise ValueError('APP_SECRET 需要至少32个字符。')
    if not isinstance(values.get('ADMIN_PASSWORD'), str) or not 6 <= len(values['ADMIN_PASSWORD']) <= 10:
        raise ValueError('管理员密码需要6至10个字符。')
    output.parent.mkdir(parents=True, exist_ok=True)
    if not output.exists():
        with output.open('x', encoding='utf-8') as stream:
            json.dump(values, stream, ensure_ascii=False, indent=2)
            stream.write('\n')
    print('已准备环境变量文件：' + str(output))
    print('管理员用户名默认为 owner；已有文件保留原值，不重新生成密码。')
    print('HEJU_API_KEY / TRIPO_API_KEY 仅在使用相应生成服务时另外配置。')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output', required=True, type=Path)
    options = parser.parse_args()
    prepare(options.output)

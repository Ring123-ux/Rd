import os


def enabled():
    return (
        os.environ.get('DOLLFIT_LOCAL_TEST') == '1'
        and not os.environ.get('RENDER')
        and os.environ.get('DOLLFIT_BIND_HOST') == '127.0.0.1'
    )


def accepts(request):
    return (
        enabled()
        and request.client is not None
        and request.client.host == '127.0.0.1'
        and request.url.hostname in ('127.0.0.1', 'localhost')
    )

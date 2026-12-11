import os
from runtime import local_testing
from .assets import restore


def main(on_server=None):
    host = os.environ.get('DOLLFIT_BIND_HOST', '0.0.0.0')
    if os.environ.get('DOLLFIT_LOCAL_TEST') == '1' and not local_testing.enabled():
        raise RuntimeError('DOLLFIT_LOCAL_TEST requires a non-Render service bound to 127.0.0.1.')
    from runtime.capabilities import measurement_enabled
    if measurement_enabled():
        restore()
    import uvicorn
    server = uvicorn.Server(uvicorn.Config(
        'runtime.cloud_app:app', host=host, port=int(os.environ.get('PORT', '10000')),
        workers=1, proxy_headers=not local_testing.enabled(),
        forwarded_allow_ips='*', timeout_keep_alive=10,
    ))
    if on_server:
        on_server(server)
    server.run()


if __name__ == '__main__':
    main()

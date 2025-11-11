# Service Testing

## TestBed Service Injection
- **Inject services for isolation** — Use TestBed.inject(ServiceClass) to inject and test a service in isolation
- **Fresh service instances** — Services are created fresh for each test when using TestBed properly
- **No fixture needed** — No need for component fixture when testing services directly

## Spy on Service Methods
- **Track method calls** — Use spyOn() on service methods to track calls and control behavior
- **Mock HTTP calls** — Use HttpTestingController or spy on methods returning observables
- **Verify parameters** — Use withCalledWith() to verify service methods were called with correct parameters

## Mocking HTTP Calls
- **Import testing utilities** — Import HttpTestingController from @angular/common/http/testing
- **Add testing module** — Add HttpClientTestingModule to TestBed imports
- **Expect and respond to requests** — Use .expectOne(url) and respond with .flush(data) or .error()
- **Verify no extra requests** — Use .verify() to ensure no unexpected HTTP requests were made

## Testing Service Methods Returning Observables
- **Mock observables** — Use RxJS of(), throwError(), or cold() marble operators for predictable testing
- **Use fakeAsync for time-based testing** — Use fakeAsync() with tick() for time-based operators
- **Subscribe and verify** — Subscribe to returned observables and verify emitted values or error handling
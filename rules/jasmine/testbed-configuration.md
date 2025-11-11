# TestBed Configuration & Component Testing

## Import TestBed and Angular Testing Utilities
- **Import testing utilities** — Import TestBed, ComponentFixture, async, fakeAsync, tick, flush, and waitForAsync from @angular/core/testing
- **Use TestBed as primary entry point** — TestBed provides the configured testing module for all Angular testing

## Configure TestBed in beforeEach
- **Use configureTestingModule()** — Define the testing module with declarations, imports, and providers
- **Include all dependencies** — Include all components, directives, services, and pipes needed by the component under test
- **Provide mock services** — Use { provide: ServiceClass, useClass: MockServiceClass } for mock or testing versions

## Create Component Fixture and Instance
- **Create fixture** — Use TestBed.createComponent(ComponentClass) to create a ComponentFixture containing the component instance
- **Access component instance** — Store the component instance at fixture.componentInstance for direct property access
- **Trigger initial change detection** — Call fixture.detectChanges() after creating the fixture to trigger Angular's initial change detection

## Fixture Utilities
- **Access raw DOM** — Use fixture.nativeElement to access the raw DOM element for querying and manipulation
- **Use debug element** — Use fixture.debugElement to access Angular's debug element wrapper with utilities like query() and By selectors
- **Manual change detection** — Use fixture.detectChanges() to manually trigger change detection when component properties change
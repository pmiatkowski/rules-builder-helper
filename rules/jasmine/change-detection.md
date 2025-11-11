# Change Detection

## Manual Change Detection
- **Call detectChanges() manually** — Call fixture.detectChanges() after modifying component properties or firing events
- **Not automatic in tests** — Change detection is not automatic in tests; manually invoke it when testing bindings
- **Multiple detection cycles** — Call multiple times if component state changes require several detection cycles

## Automatic Change Detection
- **Configure ComponentFixtureAutoDetect** — Configure TestBed with ComponentFixtureAutoDetect provider for automatic detection
- **Import the provider** — Import ComponentFixtureAutoDetect from @angular/core/testing
- **Add to providers** — Add { provide: ComponentFixtureAutoDetect, useValue: true } to TestBed providers
- **Still requires explicit calls** — Reduces manual detectChanges() calls but still required for events and state changes

## Change Detection with Signals
- **Automatic with signals** — Signals automatically trigger change detection without explicit detectChanges() calls
- **Manual for non-signals** — For non-signal properties changed in tests, still require fixture.detectChanges() to update the view
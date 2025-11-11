# Component Testing

## Querying DOM Elements
- **Use debugElement queries** — Use fixture.debugElement.query(By.css(selector)) to find elements using CSS selectors
- **Direct DOM queries** — Use fixture.nativeElement.querySelector(selector) for direct DOM access
- **Verify content and attributes** — Use .textContent for text content and .getAttribute() for element attributes

## Triggering User Events
- **Dispatch events manually** — Use element.dispatchEvent(new Event('input')) to trigger events
- **Set properties before dispatching** — Set input.value = 'text' then dispatch the input event
- **Trigger change detection** — Call fixture.detectChanges() after events to update the view

## Testing Component Outputs (EventEmitters)
- **Spy on emit() method** — Use spyOn(component.outputEvent, 'emit') to track output events
- **Verify emit calls** — Use expect(component.outputEvent.emit).toHaveBeenCalledWith(expectedValue) to verify emissions
- **Trigger output events** — Call component methods that invoke .emit() to test output behavior

## Testing Component Inputs
- **Set input properties directly** — Use component.inputProperty = value to set input values
- **Trigger change detection** — Call fixture.detectChanges() to trigger ngOnInit() and data binding
- **Verify input handling** — Verify component responds correctly to input changes

## Testing Directives
- **Apply directives in templates** — Apply directives to test elements within component templates
- **Find directive elements** — Use fixture.debugElement.query(By.directive(DirectiveClass)) to find elements
- **Access directive instance** — Use .injector.get(DirectiveClass) to access the directive instance
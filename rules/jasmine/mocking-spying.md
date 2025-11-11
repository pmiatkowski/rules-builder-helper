# Mocking & Spying Strategies

## Creating Spy Objects
- **Use jasmine.createSpyObj()** — Create mock objects with spy methods using jasmine.createSpyObj(baseName, methodNames)
- **Track method calls** — Spy objects allow tracking method calls, controlling return values, and verifying interactions

## Spying on Existing Methods
- **Use spyOn()** — Use spyOn(object, 'methodName') to spy on existing object methods
- **Configure spy behavior** — Use and.returnValue(), and.callFake(), and.throwError(), or and.callThrough()
- **Check call history** — Use .toHaveBeenCalled(), .toHaveBeenCalledWith(), .toHaveBeenCalledTimes(), and .calls

## Configuring Spy Return Values
- **Fixed return values** — Use .and.returnValue(value) for synchronous returns of fixed values
- **Custom logic** — Use .and.callFake(function) to execute custom logic, including returning observables
- **Error simulation** — Use .and.throwError() to simulate error conditions
- **Original implementation** — Use .and.callThrough() to spy while executing original implementation

## Service Mocking Patterns
- **Create fake service classes** — Implement the same interface as real services with simplified behavior
- **Use useClass in TestBed** — Use { provide: RealService, useClass: MockService } in TestBed to inject mocks
- **Simple spy objects** — Use jasmine.createSpyObj() for simple cases where you only need to track calls

## Type-Safe Spies in TypeScript
- **Cast to Jasmine.Spy** — Use (mockService.method as Jasmine.Spy).and.returnValue(value) for type safety
- **Define specific types** — Define mock objects with specific types instead of any to catch type errors
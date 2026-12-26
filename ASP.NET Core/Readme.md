# ASP.NET Core DevExtreme Drawer Example

This example creates a Drawer that switches between pages with ASP.NET Core MVC and Razor syntax. A toolbar button opens and closes the Drawer. The Drawer contains a List that navigates to the Inbox, Sent Mail, Deleted, and Spam views.

For more information about this example check the [Readme](../README.md).

## Build and Run

Prerequisites: .NET 10 SDK, Node.js. `npm install` restores the client libraries; the `CopyFilesFromNodeModules` target of the project copies them to `wwwroot` at build time.

Restore and build:
```sh
dotnet restore
dotnet build
```

Run (HTTPS on 5001, HTTP on 5000 by default):
```sh
dotnet run
```

You can also use Visual Studio: F5 / Ctrl+F5.

## Further help

DevExtreme ASP.NET Core Razor syntax: https://docs.devexpress.com/AspNetCore/400574/devextreme-based-controls/concepts/razor-syntax
Client-side API basics:
* Get/Set properties: https://js.devexpress.com/DevExtreme/Guide/jQuery_Components/Component_Configuration_Syntax/#Get_and_Set_Properties
* Call methods: https://js.devexpress.com/DevExtreme/Guide/jQuery_Components/Component_Configuration_Syntax/#Call_Methods
* Get instance: https://js.devexpress.com/DevExtreme/Guide/jQuery_Components/Component_Configuration_Syntax/#Get_a_UI_Component_Instance

To get more help with DevExtreme, submit a ticket through the [Support Center](https://supportcenter.devexpress.com/ticket/create).

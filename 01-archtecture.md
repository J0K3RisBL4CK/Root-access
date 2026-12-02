NETPULSE

Campus Connectivity Monitoring System

Course Code: BU-COS 209

Backend Architecture for Netpulse

1. Introduction

Netpulse is a platform that will help students know the condition of internet connectivity in different parts of the campus. Students can report whether the network is working well, slow or not working at all. The system will then use these reports to show the current connectivity situation in different locations.

ICT staff will also be able to give updates on reported problems and inform students when an issue is being investigated or has been resolved.

For the backend, we need a structure that can receive reports, process them, store information and send the correct results when users request them.

2. Architectural Layers

For Netpulse, I propose using a three-layer architecture. This means dividing the backend into three main parts instead of putting all the operations in one place.

The first layer is the API layer. This is where requests from the frontend enter the backend. For example, when a student submits a connectivity report, the API receives the information and passes it to the appropriate part of the system.

The second is the business logic layer. This handles the actual rules of the application. It checks whether a report contains valid information, whether the user is allowed to perform an action and how the system should process the report. It also handles the rules for updating the status of an issue.

The last layer is the data access layer. Its job is to communicate with the database. It saves new reports, retrieves information about locations and users, and updates records when necessary.

I chose this structure because each part has a different responsibility. It should also make the backend easier to understand and maintain as the application grows.

3. Main Backend Components

The backend will contain different components that work together to make Netpulse function.

Authentication and User Management

This component will handle user registration, login and user roles. Netpulse has different types of users, such as students, ICT staff and administrators. They should not all have the same permissions. For example, a student can submit a connectivity report, but only an authorised ICT staff member should be able to update the official progress of an issue.

Connectivity Reporting

This component will receive reports submitted by students. A report should contain information such as the campus location, network type and the condition of the connection. It should also record when the report was submitted.

The component will check that the required information is provided before the report is saved.

Connectivity Status

This part will help the system display the general connectivity condition of a location. Instead of showing students every individual report, the system can use recent reports to give a summary of the situation.

For example, if several students report poor connectivity in a particular location, the system can show that the connection there is slow. Old reports should not be treated as current information, so the system also needs to consider how recent a report is.

Issue Management

This component will allow authorised ICT staff to manage reported problems. An issue can move through stages such as Reported, Investigating and Resolved.

It is important to separate this from the actual connectivity condition. A network can still be slow even when ICT staff have marked the issue as resolved, so these two pieces of information should not be confused.

Official Notices

ICT staff should be able to publish notices about connectivity problems and updates. Students can then view these notices instead of depending only on individual reports.

Location Management and Audit Logs

The system will also need a way to manage campus locations so that students can select the correct place when submitting reports.

Audit logs will keep records of important actions, such as who changed an issue's status and when the change happened. This can help administrators understand what has happened to a report.

4. Technology Choice

For the backend, I propose using Java with the Spring Boot framework.

Java is a suitable option because it supports object-oriented programming and can be used to organise an application into separate components. This will be useful for Netpulse because the backend has different responsibilities, including authentication, reporting and issue management.

Spring Boot will help us build the backend application and create APIs through which the frontend can communicate with it. It also provides features that can reduce the amount of setup required when developing a Java backend.

For storing information, PostgreSQL is a proposed database choice. Netpulse will need to store related information about users, locations, reports and issue updates. PostgreSQL supports relationships between data, which makes it a reasonable choice for this type of application.

These are proposed technologies for the project. The final choice should also consider the team's knowledge, available resources and the requirements of the application.

5. Conclusion

The proposed architecture separates Netpulse into different layers and components so that each part has a clear responsibility. The API receives requests, the business logic processes them and the data access layer handles communication with the database.

This structure should give us a manageable starting point for developing the backend. It also leaves room for the application to be improved as more features are added.
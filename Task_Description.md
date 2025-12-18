Develop a Music Streaming App

This app should allow users to listen to music, create and share playlists, follow favorite artists, and view upcoming concert dates. Additionally, the app should recommend songs based on user preferences:

Implement a music player with a wide range of music playlist creation capabilities
Enable social interaction features like following musicians and sharing playlists
Implement a recommendation engine to suggest music based on users' listening habits
Task Description
Set up Your Project
Press the start button to create a Git repository in GitLab. A template will be cloned to your project space in Gitlab.
Clone the repository locally.
Study the project scope and select the libraries and technologies you will need.
Create a project inside your cloned repository using create-next-app or any other preferred Next.js setup method.

Develop Your web Application
General Requirements

Project Setup: The project must be properly set up using create-next-app or any other preferred Next.js setup method. Your project must have a "start" script to run the project locally. Also, specify the version of Node.js you are using for the project.
Routing: Implement Next.js file-system-based routing and, if needed, dynamic routing.
Components: Efficiently use React components, props, state, and lifecycle methods:
One component per file
Shared code should be moved to hooks
At least two custom hooks per project
HTML tags should be used appropriately; not everything is built from <div>.
APIs: Use Next.js API routes to build your APIs if your project requires a back end.
Interactivity: The application should be interactive, meaning that the state of the application should change when a user interacts with it.
Hooks: Use useState and useEffect hooks.
SSR: Leverage Next.js's built-in server-side rendering (SSR) capabilities.
SEO: Develop with SEO in mind, using Next.js's Head component to change the page title and meta tags.
Data Fetching: Depending on the project, the student should implement one or all of the data fetching methods provided by Next.js, like getStaticProps, getStaticPaths, and getServerSideProps.
Styling: Use Tailwind or other CSS solutions to style your application.
State Management: If your project is complex, use a state management library like Redux or Mobx.
Integration: Incorporate external APIs and understand how to handle API requests in a Next.js environment.
Testing: Write unit tests for the components using testing libraries and tools such as Jest and React Testing Library.
Deployment: The web application should be deployed on Vercel or any other cloud platform that supports Next.js. Ensure that it is accessible to the public via a web address.
Error Handling: The project should be able to gracefully handle errors and display appropriate error messages to users.
Optimization: Implement modern web best practices for performance, including lazy loading, chunking, and image optimization using the Next.js Image component.
User Experience: The application should be intuitive and easy to navigate and have a clean and attractive interface.
Code Quality: The code should follow best practices for readability, scalability, and performance (SOLID, DRY principles).

Task Evaluation
Your solution should meet the following criteria.

Criteria	Description	Max Points
Project Setup and Routing	Proper setup using create-next-app or other methods and correct implementation of routing	10 points
Component Usage	Efficient use of React components, props, state, and lifecycle methods	10 points
APIs and Integration	Proper use of Next.js API routes for back-end needs and successful integration of external APIs	10 points
Interactivity and Hooks	Application should be responsive to user interactions and demonstrate correct use of useState and useEffect hooks	9 points
SSR and Data Fetching	Effective use of SSR and correct implementation of data fetching methods (server components are used in most cases; client components are used only on interactive pages)	9 points
SEO and Optimization	Effective use of SEO techniques and implementation of web performance best practices (lazy loading, chunking, image optimization)	9 points
Styling	Application has enough styling provided by Tailwind or custom CSS solutions.	7 points
State Management	Use of Redux, Mobx, or other state management libraries for complex states	7 points
Testing	Adequate unit testing of components using Jest and React Testing Library. 60% test coverage is required. Students should present test coverage metrics for evaluation.	8 points
Deployment	Successful deployment on Vercel or another platform, website accessibility	8 points
Error Handling	Graceful handling of errors and display of appropriate error messages to users	6 points
Code Quality	Adherence to best practices for readability, scalability, and performance	7 points

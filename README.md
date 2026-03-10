# Project Description

Live Demo Link of Project: <a>https://browser-markdown-fv4ssw6ic-sjiasengs-projects.vercel.app/</a>

## 1. Project Choice
Project 1: The "Notebook" - Multi-File Markdown Editor

Instructions & Requirements:

• Product Details: A browser-based note-taking application with a three-panel
layout (file list, Markdown editor, live preview). It allows users to create, manage,
and edit multiple Markdown files, with all data saved locally in the browser.

• Objective: The objective is to create a lightweight, browser-based note-taking
application that allows users to write, manage, and preview multiple Markdown
files in a clean, three-panel interface, providing a seamless writing experience.

• Target User: A writer, developer, or student needing a simple, persistent tool
for organizing and writing Markdown notes directly in their browser.

## 2. Justification of Tools
a. Next.js (TypeScript): A React-based framework that are able to handle the frontend UI, backend APIs while supporting the browser-stored data requirements under monolithic architecture which greatly fit the needs of the selected project.

b. v0 (LLM): A LLM which greatly support the UI construction under Next.js while able to effectively managing the browser-stored data making it compatible with selected project. Aside, sufficient free credits are provided which aid to decrease the budget of the software development. 

Link: <a>https://v0.app</a>

c. Shadcn/ui: Provides ready-to-use React components for clean and consistent UI and greatly pairs with the v0 LLM.

d. react-markdown: Renders Markdown content in React for the live preview panel.

e. next-themes: Provides dark/light theme toggling support.

f. react-resizable-panels: Enables draggable resizing of the three-panel layout.

g. vercel: A cloud platform for frontend and full-stack developers to deploy web applications quickly and easily through cli with support on Next.js framework.

## 3. High Level Approach
**My strategy include both single prompt and chain of prompts.**

To begin with, the whole functionalities, requirements, data handling and layouts are introduced to the LLM to generate a draft which is closely related to the final system. As the draft is generated, chain of prompts are implemented in order to further enhance the functionalities and usabilities of the system according to the needs. This is repeatedly done until a desired final application is acquired in terms of system functionalities, design theme and also data handling logics. As if any error arises in between the chain of prompts, debugging approach (prompts) will be introduced in order to resolved the defects detected in the system.

**Structure Logics:**

- The UI Components are separated into FileList, Editor and Preview Section for readability and maintainability. Each of the UI Components are then combined to form a final interface for the Markdown System with different Logics chaining from one to another.

- To store the data with browser-based approach, localstorage method is implemented to store the file name and the file content under the json structure for readbility and maintainability. 

<br/>

Sample Data Structure in JSON Format:

*0: {id: "file-id", name: "file-name", content: "#New Document, created-at: "time", updated-at: "time"}*

- React-hooks, helper functions and libraries of UI are also separated into their respected folders for easier modification purpose.

## 4. Final Prompts
### Single Prompt Approach
`Prompt 1: Project Description and Layout Setup` 

```
Create a three-panel browser-based Markdown Notebook application.

Theme:
Light-Weighted, Clean and Intuitive

Requirements:

1. Layout:
   - Left panel: list of markdown files (file names)
   - Center panel: markdown editor textarea
   - Right panel: live preview rendering markdown
   - Responsive design using TailwindCSS

2. Functionality:
   - Write, Manage, and Preview multiple Markdown
      files in a clean and three-panel interface

   Sample Activity:
   - Users can select a file from the list
   - The editor shows the content of the selected file
   - Live preview updates as the user types


3. Code structure:
   - Separate components for FileList, Editor, and Preview
   - Keep code organized for readability

4. Data:
  - Utilize React State to Store, Update and Display the data.
  - Store data in browser only in the json format under LocalStorage.
```

### Chain of Prompts Approach
`Prompt 2: Addition of Project Functionalities`
```
To enhance the user experience of the system include both functionalities stated below:

- Theme Toggle (Dark/Light Mode) Button: Allow users to switch between dark mode and light mode

- Resizable Panels: Users can resize the three panels (left file list, center editor, right preview) by dragging the borders

- Propose a better responsive design in mobile device: The preview section is positioned below the editor section to effectively preview the changes

- Include confirmation dialog before deleting a file: the file is removed only if the user confirms; otherwise, it remains unchanged  
``` 


`Prompt 3: Hydration Issue Resolving`
```
Fix the following React/Next.js issue in a Markdown Notebook application:

Problem:
- There is a hydration error caused by a <button> being nested inside another <button>.
- The error occurs in the FileList component, where each file item is wrapped in a <button> and contains a Shadcn/ui <Button> component (which renders as <button>).
```

`Prompt 4: Confirmation Dialogue Debug on Delete Action`
```
The changes effectively resolve the hydration error. However, the inclusion of confirmation dialogue upon deletion is removed. Do ensure that the component are able to function without hydration error, while including the deletion dialogue upon delete button is initiated on the selected file.
```

## 5. Instructions

### Pre-requisite

Checking Node.js and NPM Installation Version :
 - Node: v22+ 
 - NPM: v10+

```
node -v
npm -v
```

Switch / Install Accordingly with NVM:
```
nvm current
```
```
nvm install 22
```
```
nvm use 22
```

Checking Git Installed:
```
git -v 
```


### 1. Repository Cloning
```
git clone https://github.com/Sjiaseng/browser-markdown-app.git
```

```
cd browser-markdown-app
```

### 2. Installing Dependencies
```
npm install
```

### 3. Run System
```
npm run dev
```

Navigate to: <a> http://localhost:3000 </a>

### @Optional: Building Production
```
npm run build
```
```
npm run start
```

Navigate to: <a> http://localhost:3000 </a>

### @Optional: Deploy to Vercel

```
npm install -g vercel
```

```
vercel version
```

```
vercel login
```

Run System before Deploying: (Production Supported)
```
npm run dev
```
or 
```
npm run start
```

Start deploying:
```
vercel
```

Options:
```
? Set up and deploy “browser-markdown-app”? yes
? Which scope should contain your project? your projects
? Link to existing project? no
? What’s your project’s name? browser-markdown-app
? In which directory is your code located? ./
Default selections for following Options...
```

`Navigate to Link provided.`

## 6. Challenge and Iteration
One of the main challenges arose when resolving the hydration error caused by a "button" nested inside another "button" in the FileList component as shown at **Prompt 3**. 

Following the LLM's suggestions fixed the hydration error, but it inadvertently removed the delete confirmation dialogue as requested from **Prompt 2**.

 To address this, I created the **Prompt 4** to reiterate the needs to include the delete confirmation dialogue to the LLM while emphasize the needs of keeping Hydration Error away and remain the other functionalities to prevent accidental removal of other components. 

This demonstrates LLMs may occasionally overlook prior instructions or remove existing features upon handling a new prompt.

As such, iterative prompts and clear restatement of constraints are essential to preserve all desired functionalities to achieve final outcome.

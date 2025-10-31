# Project

## _The Project

This project was developed using Vite.dev

[![N|](https://img.shields.io/npm/v/vite.svg)](https://npmjs.com/package/vite) [![N|](https://img.shields.io/node/v/vite.svg)](https://nodejs.org/en/about/releases/) [![N|](https://img.shields.io/badge/yarn-latest-green&logo=Yarn)](https://github.com/yarnpkg/berry)

- Context and description of the project will be written in the future
- To run the project, follow the steps in the Installation session below
- :D

## Features

- New Features will be added here soon

## Tech

Until the moment Keirus Admin uses a number of open source projects to work properly:

- [React] - A JavaScript library for building user interfaces!
- [Atomic-Design] - Atomic Design Methodology
- [TypeScript] - TypeScript is JavaScript with syntax for types.
- [Eslint] - ESLint statically analyzes your code to quickly find problems.
- [NodeJS] - evented I/O for the backend
- [Prettier] - An opinionated code formatter
- [Axios] - Axios is a simple promise based HTTP client for the browser and node.js.
- [Material-UI] - Intuitive React UI tools
- [Styled-Components] - Visual primitives for the component age.

## Installation

Make sure you have NodeJS installed on your machine.

Install yarn globally on your machine

Done that clone the project on Github

Install the dependencies and devDependencies and start the server.

After installing all dependencies confiture your localhost for test

## Configuring Localhost for testing

Here we need some changes into your environment, we will need to edit the file hosts (related to the TCP/IP) of your PC (win, mac or linux).
The backend credential will only allows requesting that are triggered from the same domain, so add at your hosts the entries:

After that you wont be able to access the project using your localhost or apipa address (127.0.0.1 or something like this).
You MUST use the address:

## Environment Variables

Have some files in the root of the project with the **.env** prefix, each file has all the necessary environment variables to run in the corresponding mode.

All the scripts in the package.json know wich .env file needs to be loaded accordin he suffix , as example to run build on dev mode use

| Variable         | Description                           |
| ---------------- | ------------------------------------- |
| VITE_API_URL     | Base api url                          |
| VITE_URL_CSRF    | End point to get a CSRF Cookie        |
| VITE_LERN_PORTAL | URL used on redirects to learn center |
| VITE_API_MEDIA   | Media api base url                    |
| APP_HOST         | Hostname for app                      |

#### How to Edit Hosts File in Windows

Right-click to Run as administrator. Once in Notepad, go to File -> Open. Get to C:\Windows\System32\Drivers\etc and make sure to select All Files to find the hosts file. Now you can edit the hosts file

#### Edit the Hosts File in Linux

In Linux, you can use your favorite text editor to do the job. Here, we will use Gedit in Ubuntu. Open the Terminal by pressing Ctrl+Alt+T.

(then key in your admin password)

To open the hosts file using Gedit, type the following command and press Enter:

Add the targeted IP address followed by a space:

#### Edit the Hosts File in MacOS

Click on the Launchpad and open Terminal.
We’ll be using the Nano Editor. To run it as an administrator (type in your password), run command:

You’ll be directed to the hosts file and add

Make sure to save your changes using the Ctrl + O shortcut.

## Building for source

For local test:

For production release:

## License

> **Will be Decided**

[//]: # " Variables "
[prettier]: https://prettier.io/
[eslint]: https://eslint.org/
[react]: https://reactjs.org/g
[typescript]: https://www.typescriptlang.org/
[nodejs]: https://nodejs.org/en/
[axios]: https://axios-http.com/
[material-ui]: https://mui.com/
[styled-components]: https://styled-components.com/
[Atomic-Design]: https://atomicdesign.bradfrost.com/chapter-2/

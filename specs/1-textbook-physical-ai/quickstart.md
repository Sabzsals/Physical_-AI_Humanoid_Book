# Quick Start Guide: Physical AI & Humanoid Robotics Textbook

**Feature**: Physical AI & Humanoid Robotics Textbook
**Date**: 2026-01-07
**Branch**: 1-textbook-physical-ai

## Overview

This guide provides a quick setup process to get the Physical AI & Humanoid Robotics textbook running locally. The textbook is built using Docusaurus, a modern static site generator optimized for documentation and educational content.

## Prerequisites

Before starting, ensure you have the following installed on your system:

- **Node.js**: Version 18 or higher
- **npm**: Version 8 or higher (usually included with Node.js)
- **Git**: For version control and cloning the repository
- **Python 3.9+**: For code examples and simulation environments
- **ROS 2**: Humble Hawksbill or later (for robotics examples)

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd <repository-name>
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Start the Development Server

```bash
npm start
```

This command starts a local development server and opens the textbook in your default browser at `http://localhost:3000`.

## Project Structure

The textbook follows a modular structure organized by modules and chapters:

```
docs/
├── module-1-foundations/           # Module 1: Foundations of Physical AI
│   ├── chapter-1-physical-ai-intro/    # Chapter 1: Introduction to Physical AI
│   │   ├── index.md                    # Main chapter page
│   │   ├── learning-objectives.md      # Chapter learning objectives
│   │   ├── concept-explanation.md      # Conceptual explanations
│   │   ├── technical-depth.md          # Technical implementation details
│   │   └── summary.md                  # Chapter summary
│   ├── chapter-2-embodied-intelligence/
│   └── ...
├── module-2-robotics-middleware/   # Module 2: Robotics Middleware
├── module-3-simulation/            # Module 3: Simulation and Control
├── module-4-ai-brains/             # Module 4: AI Brains & Autonomous Humanoids
└── src/
    ├── components/                 # Custom React components
    ├── pages/                      # Additional pages
    ├── theme/                      # Custom theme components
    └── css/                        # Custom CSS styles
```

## Adding New Content

### Creating a New Chapter

1. Create a new directory under the appropriate module:
   ```bash
   mkdir docs/module-1-foundations/chapter-3-new-chapter
   ```

2. Create the required files for the chapter:
   ```bash
   touch docs/module-1-foundations/chapter-3-new-chapter/{index.md,learning-objectives.md,concept-explanation.md,technical-depth.md,summary.md}
   ```

3. Add content to each file following the standard format:
   ```markdown
   ---
   title: Chapter Title
   sidebar_position: 3
   ---

   # Chapter Title

   [Chapter content here]
   ```

4. Update the `sidebar.js` file to include the new chapter in the navigation.

### Content Format

Each content file should follow this structure:

```markdown
---
title: Page Title
sidebar_position: X
description: Brief description of the content
keywords: [list, of, relevant, keywords]
---

# Page Title

## Learning Objectives

- Objective 1
- Objective 2
- Objective 3

[Main content with appropriate headings and formatting]

## Summary

Brief summary of key concepts covered in this section.
```

## Code Examples

The textbook includes code examples that can be run alongside the content:

1. Code examples are stored in the `examples/` directory
2. Python examples are in `examples/python/`
3. ROS 2 workspaces are in `examples/ros2-workspaces/`

To run a Python example:
```bash
cd examples/python/chapter-7-communication-nodes
python example.py
```

## Simulation Environment

For chapters involving simulation:

1. Ensure ROS 2 is installed and sourced
2. Navigate to the appropriate simulation workspace
3. Launch the simulation environment:
   ```bash
   cd examples/ros2-workspaces/textbook-examples
   source install/setup.bash
   ros2 launch <package_name> <launch_file>.py
   ```

## Building for Production

To build the static site for deployment:

```bash
npm run build
```

The built site will be available in the `build/` directory.

## Running Tests

To run content validation tests:

```bash
npm test
```

To run accessibility tests:

```bash
npm run test:accessibility
```

## Development Commands

- `npm start`: Start the development server
- `npm run build`: Build the static site
- `npm run serve`: Serve the built site locally
- `npm run docusaurus`: Run Docusaurus commands directly
- `npm run test`: Run content validation tests
- `npm run prettier`: Format all content files

## Custom Components

The textbook includes custom components for educational content:

- `@site/src/components/CodeExample`: For displaying and running code examples
- `@site/src/components/Diagram`: For displaying technical diagrams
- `@site/src/components/Exercise`: For interactive exercises
- `@site/src/components/LearningPath`: For showing learning paths

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-chapter`
3. Make your changes
4. Commit your changes: `git commit -m 'Add new chapter on topic'`
5. Push to the branch: `git push origin feature/new-chapter`
6. Submit a pull request

## Troubleshooting

### Common Issues

**Issue**: Development server doesn't start
**Solution**: Ensure all dependencies are installed with `npm install`

**Issue**: Content doesn't appear in sidebar
**Solution**: Check that the `sidebar_position` is set correctly in the frontmatter

**Issue**: Code examples don't run
**Solution**: Verify Python/ROS 2 installation and environment setup

## Next Steps

1. Explore the existing modules and chapters to understand the content structure
2. Review the development guidelines in the contributing documentation
3. Set up your preferred code editor with Markdown and JavaScript support
4. Begin creating or modifying content following the established patterns
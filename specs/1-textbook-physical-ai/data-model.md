# Data Model: Physical AI & Humanoid Robotics Textbook

**Feature**: Physical AI & Humanoid Robotics Textbook
**Date**: 2026-01-07
**Branch**: 1-textbook-physical-ai

## Overview

This document defines the data model for the Physical AI & Humanoid Robotics textbook content management system. The model represents the core entities and relationships needed to structure, store, and retrieve educational content in a Docusaurus-based platform.

## Core Entities

### 1. Textbook
- **Description**: The complete textbook with all modules, chapters, and content
- **Fields**:
  - `id`: Unique identifier for the textbook
  - `title`: "Physical AI & Humanoid Robotics: Embodied Intelligence in the Real World"
  - `subtitle`: Descriptive subtitle for the textbook
  - `version`: Semantic version of the textbook content
  - `authors`: Array of author objects
  - `modules`: Array of Module objects
  - `learningPaths`: Array of LearningPath objects
  - `metadata`: Additional metadata (publication date, edition, etc.)
  - `createdAt`: Creation timestamp
  - `updatedAt`: Last update timestamp

### 2. Module
- **Description**: A major section of the textbook containing related chapters
- **Fields**:
  - `id`: Unique identifier for the module
  - `title`: Title of the module (e.g., "Foundations of Physical AI")
  - `description`: Brief description of the module's content
  - `moduleNumber`: Sequential number (1-4) indicating order in textbook
  - `chapters`: Array of Chapter objects
  - `learningObjectives`: Array of high-level learning objectives for the module
  - `estimatedHours`: Estimated time to complete the module
  - `prerequisites`: Array of prerequisite module IDs
  - `createdAt`: Creation timestamp
  - `updatedAt`: Last update timestamp

### 3. Chapter
- **Description**: A chapter within a module containing focused content on specific topics
- **Fields**:
  - `id`: Unique identifier for the chapter
  - `title`: Title of the chapter (e.g., "Introduction to Physical AI")
  - `description`: Brief description of the chapter content
  - `chapterNumber`: Sequential number within the module
  - `moduleId`: Reference to parent Module
  - `sections`: Array of Section objects
  - `learningObjectives`: Array of specific learning objectives
  - `prerequisites`: Array of prerequisite chapter IDs
  - `estimatedHours`: Estimated time to complete the chapter
  - `difficulty`: Difficulty level (beginner, intermediate, advanced)
  - `tags`: Array of topic tags for categorization
  - `codeExamples`: Array of CodeExample objects
  - `exercises`: Array of Exercise objects
  - `summary`: Chapter summary content
  - `references`: Array of citation references (APA format)
  - `createdAt`: Creation timestamp
  - `updatedAt`: Last update timestamp

### 4. Section
- **Description**: A subsection of a chapter focusing on a specific concept or topic
- **Fields**:
  - `id`: Unique identifier for the section
  - `title`: Title of the section
  - `sectionNumber`: Sequential number within the chapter
  - `chapterId`: Reference to parent Chapter
  - `content`: Main content in Markdown format
  - `contentType`: Type of content (conceptual, technical, example, exercise)
  - `learningObjectives`: Specific learning objectives for this section
  - `diagrams`: Array of diagram descriptions and references
  - `examples`: Array of Example objects
  - `exercises`: Array of Exercise objects
  - `relatedSections`: Array of related section IDs
  - `createdAt`: Creation timestamp
  - `updatedAt`: Last update timestamp

### 5. Example
- **Description**: A code example or practical demonstration within content
- **Fields**:
  - `id`: Unique identifier for the example
  - `title`: Title of the example
  - `description`: Brief description of the example
  - `sectionId`: Reference to parent Section
  - `language`: Programming language (python, c++, etc.)
  - `code`: Source code content
  - `explanation`: Explanation of the code functionality
  - `expectedOutput`: Description of expected output or behavior
  - `dependencies`: Array of required dependencies or setup steps
  - `difficulty`: Difficulty level
  - `createdAt`: Creation timestamp
  - `updatedAt`: Last update timestamp

### 6. Exercise
- **Description**: An exercise or assignment for students to complete
- **Fields**:
  - `id`: Unique identifier for the exercise
  - `title`: Title of the exercise
  - `description`: Detailed description of the exercise
  - `chapterId`: Reference to parent Chapter (if chapter-level exercise)
  - `sectionId`: Reference to parent Section (if section-level exercise)
  - `type`: Type of exercise (coding, conceptual, simulation, etc.)
  - `difficulty`: Difficulty level
  - `estimatedTime`: Estimated time to complete the exercise
  - `instructions`: Detailed instructions for completing the exercise
  - `requirements`: Specific requirements or constraints
  - `solution`: Suggested solution (may be hidden initially)
  - `rubric`: Grading criteria
  - `createdAt`: Creation timestamp
  - `updatedAt`: Last update timestamp

### 7. LearningPath
- **Description**: A curated sequence of modules and chapters for specific learning goals
- **Fields**:
  - `id`: Unique identifier for the learning path
  - `title`: Title of the learning path
  - `description`: Description of the learning path
  - `targetAudience`: Intended audience (beginners, professionals, etc.)
  - `modules`: Array of ordered Module references
  - `chapters`: Array of ordered Chapter references
  - `estimatedDuration`: Total estimated time to complete the path
  - `prerequisites`: Prerequisites for starting the path
  - `outcomes`: Expected learning outcomes
  - `createdAt`: Creation timestamp
  - `updatedAt`: Last update timestamp

### 8. Author
- **Description**: Information about an author contributing to the textbook
- **Fields**:
  - `id`: Unique identifier for the author
  - `name`: Full name of the author
  - `affiliation`: Institution or organization affiliation
  - `credentials`: Academic or professional credentials
  - `expertise`: Areas of expertise
  - `bio`: Brief biography
  - `contact`: Contact information
  - `createdAt`: Creation timestamp
  - `updatedAt`: Last update timestamp

### 9. Citation
- **Description**: A reference citation in APA format
- **Fields**:
  - `id`: Unique identifier for the citation
  - `apaFormat`: Full citation in APA format
  - `title`: Title of the cited work
  - `authors`: Array of author names
  - `year`: Publication year
  - `journal`: Journal or publication name
  - `doi`: Digital Object Identifier (if applicable)
  - `url`: URL link to the resource
  - `accessDate`: Date the resource was accessed
  - `chapterId`: Reference to the chapter where cited
  - `sectionId`: Reference to the section where cited
  - `createdAt`: Creation timestamp
  - `updatedAt`: Last update timestamp

## Relationships

### Module-Chapter Relationship
- One Module contains many Chapters
- Each Chapter belongs to exactly one Module
- Hierarchical relationship with sequential ordering

### Chapter-Section Relationship
- One Chapter contains many Sections
- Each Section belongs to exactly one Chapter
- Hierarchical relationship with sequential ordering

### Section-Example Relationship
- One Section contains many Examples
- Each Example belongs to exactly one Section
- Content enhancement relationship

### Chapter-Exercise Relationship
- One Chapter contains many Exercises
- Each Exercise belongs to exactly one Chapter or Section
- Assessment relationship

### LearningPath-Module/Chapter Relationship
- One LearningPath contains many Modules and Chapters
- Modules and Chapters can be part of multiple LearningPaths
- Many-to-many relationship with ordering

## Content Chunking for RAG

### Semantic Chunking Strategy
- **Chapter-level chunks**: Complete chapters for comprehensive topic retrieval
- **Section-level chunks**: Individual sections for specific concept retrieval
- **Example-level chunks**: Individual examples for code/reference retrieval
- **Exercise-level chunks**: Individual exercises for assignment retrieval

### Metadata for Retrieval
- Semantic tags for topic classification
- Difficulty indicators for appropriate content selection
- Prerequisite relationships for progressive learning
- Cross-references between related concepts
- Timestamps for content freshness assessment

## Validation Rules

### Content Structure Validation
- Each Module must have 3-5 Chapters
- Each Chapter must have Learning Objectives, Content, and Summary
- Each Section must have appropriate Content Type designation
- All references must follow APA format

### Relationship Validation
- All child entities must have valid parent references
- Sequential numbering must be consistent within parent containers
- Prerequisite relationships must form acyclic graphs
- Cross-references must point to existing entities

### Quality Validation
- All content must meet accessibility standards
- Code examples must be syntactically correct
- Learning objectives must be measurable and specific
- Exercises must have clear instructions and expected outcomes
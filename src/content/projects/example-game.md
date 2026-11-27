---
title: 'Adventure Of Jaka Sembung'
category: 'game-development'
projectType: '2D Adventure'
featured: true
year: 2026
summary: 'Jaka Sembung is a 2D top-down action-adventure game inspired by Indonesian folklore and the legendary character Jaka Sembung. This project combines game design with AI programming techniques such as Finite State Machines (FSM) and A* Pathfinding to create smarter and more engaging enemy behavior.'
coverImage: '/images/projects/Jaka%20sembung/map%201.png'
coverAlt: 'Map view from Jaka Sembung'
technologies:
  - Unity
  - C#
  - A* Pathfinding
role: 'Game Programmer'
engine: 'Unity C#'
---

## Introduction

Jaka Sembung started as an idea to bring a classic Indonesian legend into a modern gaming experience. While many games draw inspiration from international myths and stories, I wanted to create something that highlights local culture while still delivering fun and engaging gameplay.

The game focuses on exploration, combat, and boss battles. Throughout the adventure, players encounter different enemy types, navigate challenging environments, and face bosses inspired by characters from the original story.

## Technical Implementation

### Enemy AI with Finite State Machines

One of the main technical focuses of the project was implementing enemy behavior using Finite State Machines (FSM).
Enemies can switch between different states such as:

Idle,
Patrol,
Chase,
Attack,
Return,
Death.

This approach made enemy behavior easier to manage while allowing enemies to react naturally to player actions.

<img class="project-inline-media" src="/images/projects/Jaka%20sembung/jaka.gif" alt="Enemy navigation demonstration" />

### A* Pathfinding

To improve navigation, enemies use the A* Pathfinding Algorithm to find the most efficient path toward the player while avoiding obstacles.
Instead of simply moving in a straight line, enemies can intelligently navigate around walls and environmental objects, making encounters feel more realistic and challenging.

## What I Learned

One of the biggest things I learned from this project was how to implement the A* Pathfinding Algorithm from scratch and integrate it into an actual game environment.

Rather than simply using an existing pathfinding package, I implemented my own A* system to control how enemies navigate through the game's levels. This gave me a much better understanding of how pathfinding works behind the scenes and how algorithms learned in theory can be applied to a real gameplay system.

Working on the A* implementation helped me understand that implementing an algorithm in a real game is different from simply understanding its theory. I had to consider things such as grid size, obstacle detection, movement limitations, search range, and how frequently paths should be recalculated.

I learned how to create a grid-based pathfinding system, detect obstacles, and calculate the best route from an enemy to the player. I also learned how G-Cost, H-Cost, and F-Cost work together to find an efficient path.

I also learned how important it is to connect individual systems together. A* handles navigation, while the FSM handles enemy decision-making. Combining the two created a more complete enemy AI system rather than treating each algorithm as an isolated feature.

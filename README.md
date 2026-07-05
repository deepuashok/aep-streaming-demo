# Adobe Experience Platform Streaming Demo

## Overview

This repository demonstrates how customer profile and event data can be streamed into Adobe Experience Platform using REST APIs and XDM schemas.

The project simulates a real enterprise implementation while avoiding proprietary client code.

---

## Features

- XDM Profile Schema
- XDM Experience Event Schema
- Dataset Configuration
- Streaming Ingestion
- Identity Service
- Sample Payloads
- REST API Examples

---

## Folder Structure

```
schemas/
datasets/
payloads/
api/
scripts/
docs/
diagrams/
```

---

## Architecture

CRM / Website
        │
        ▼
Adobe Edge Network
        │
        ▼
Streaming API
        │
        ▼
Dataset
        │
        ▼
Identity Service
        │
        ▼
Real-Time Profile
        │
        ▼
Audience
        │
        ▼
Journey Optimizer

---

## Technologies

- Adobe Experience Platform
- Adobe Journey Optimizer
- REST API
- JavaScript
- JSON
- Node.js
- SQL
- Git

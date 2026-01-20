# Blueprint

## Overview

This project is a web-based application designed for property management. It provides a central hub for various management tasks, including cleaning schedules, maintenance reports, marketing, and tax information. The application is built with modern web technologies, focusing on a component-based architecture using Web Components.

## Implemented Features

*   **Main Hub:** A central dashboard providing access to different modules of the application.
*   **Settings Application:** A dedicated section for users to configure their personal and property information.
*   **Cleaning & Staff:** A module to organize cleaning shifts and manage maintenance notices in real-time.
*   **Pro Website:** A tool to create and edit a professional, mobile-friendly website.
*   **Marketing:** Tools for customer loyalty to encourage direct bookings.
*   **Experiences:** A feature to increase revenue by offering extra services, activities, and local products.
*   **Tax Module:** A section to manage tax-related information for properties.

## Current Plan

The current goal is to enhance the "Settings" application by adding dynamic fields for property names based on the number of properties specified by the user.

### Steps

1.  **Update `blueprint.md`:** Reflect the new dynamic functionality.
2.  **Update `settings/main.js`:**
    *   In the `PropertyInfo` web component, add an event listener to the "Número de Propiedades" input.
    *   When the value changes, dynamically generate a corresponding number of `form-input` elements for each property's name.
3.  **Update `settings/style.css`:** Ensure the dynamically generated fields are styled correctly.

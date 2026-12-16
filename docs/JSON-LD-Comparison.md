# JSON-LD Comparison Report

## Adyuta Academy

### Organization Data
- **Organization Node**: Defined in `src/lib/structured-data.ts` and used to create the `Organization` node in the JSON-LD graph.
- **Details**: Includes legal name, URL, and other relevant information.

### Web Page Data
- **WebPage Node**: Created by the `createPageGraph` function in `src/lib/structured-data.ts`.
- **Details**: Includes page URL, title, description, and breadcrumbs.

### Breadcrumb Data
- **BreadcrumbList Node**: Created by the `breadcrumbListNode` function.
- **Details**: Each breadcrumb item is a `ListItem` with a name, position, and URL.

### FAQ Data
- **FAQPage Node**: Defined in the frontmatter of the homepage (`src/pages/index.astro`).
- **Details**: Converted to JSON-LD format using the `FAQPage` schema.

### HowTo Data
- **HowTo Node**: Defined in the frontmatter of the homepage.
- **Details**: Converted to JSON-LD format using the `HowTo` schema.

### Service Data
- **Service Node**: Created by the `createServiceGraph` function.
- **Details**: Includes service name, description, and URL.

## Pusat Training K3

### Organization Data
- **Organization Node**: Defined in `src/lib/training-structured-data.ts`.
- **Details**: Includes name, alternate name, legal name, URL, email, telephone, tax ID, identifier, and a `PostalAddress`.

### Course Data
- **Course Node**: Created by the `trainingPageJsonLd` function.
- **Details**: Includes course name, description, URL, image, provider, and language.

### Course Instance Data
- **CourseInstance Node**: Created for each related schedule.
- **Details**: Includes course mode, start date, end date, and location.

### Event Data
- **Event Node**: Created for each schedule.
- **Details**: Includes event status, location, and offers.

### FAQ Data
- **FAQPage Node**: Created when a `training-faq` block is present.
- **Details**: Built from the block's `items`.

## TNV Certification

### Organization Data
- **Organization Node**: Defined in `src/lib/structured-data.ts`.
- **Details**: Includes name, alternate name, URL, description, logo, image, email, telephone, and address.

### Service Data
- **Service Node**: Created by the `servicePageJsonLd` function.
- **Details**: Includes service name, description, URL, image, service type, and category.

### Training Data
- **Course Node**: Created by the `trainingPageJsonLd` function.
- **Details**: Includes course name, description, URL, image, language, related services, and schedules.

### Article Data
- **Article Node**: Created by the `articlePageJsonLd` function.
- **Details**: Includes article headline, name, description, URL, image, date published, date modified, language, publisher, and related services/courses.

## Summary

### Adyuta Academy
- **Strengths**: Comprehensive organization and web page data, detailed breadcrumb and FAQ data.
- **Weaknesses**: Limited service and training data.

### Pusat Training K3
- **Strengths**: Detailed course and event data, comprehensive FAQ data.
- **Weaknesses**: Limited service and article data.

### TNV Certification
- **Strengths**: Comprehensive service, training, and article data.
- **Weaknesses**: Limited course instance and event data.

### Best Practices
- **Organization Data**: Ensure all organization details are complete and accurate.
- **Web Page Data**: Include page URL, title, description, and breadcrumbs.
- **Breadcrumb Data**: Each breadcrumb item should have a name, position, and URL.
- **FAQ Data**: Convert FAQ data to JSON-LD format using the `FAQPage` schema.
- **Service Data**: Include service name, description, and URL.
- **Training Data**: Include course name, description, URL, image, provider, and language.
- **Article Data**: Include article headline, name, description, URL, image, date published, date modified, language, publisher, and related services/courses.

### Recommendations
- **Adyuta Academy**: Enhance service and training data to provide a more comprehensive JSON-LD structure.
- **Pusat Training K3**: Enhance service and article data to provide a more comprehensive JSON-LD structure.
- **TNV Certification**: Enhance course instance and event data to provide a more comprehensive JSON-LD structure.

### Conclusion
- **Adyuta Academy**: Focus on enhancing service and training data.
- **Pusat Training K3**: Focus on enhancing service and article data.
- **TNV Certification**: Focus on enhancing course instance and event data.

This report provides a detailed comparison of JSON-LD implementations across the three repositories, highlighting strengths, weaknesses, and best practices for each. It also offers recommendations for improving the JSON-LD structures in each repository.
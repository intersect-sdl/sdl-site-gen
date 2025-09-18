# BPMN SVG Rendering Test

This page demonstrates the new BPMN SVG rendering implementation that upgrades from informative placeholders to sophisticated diagram previews.

## ACL Workflow Analysis

The ACL platform includes a complete BPMN workflow that demonstrates synthesis and characterization processes.

:::bpmn{src="../../../platforms/acl/acl-workflow.bpmn" width="900" height="500"}
This is the complete ACL workflow showing the synthesis pipeline from precursors to analysis. The workflow includes multiple characterization steps and decision points.
:::

## Compact View

For documentation that needs smaller diagrams:

::bpmn{src="../../../platforms/acl/acl-workflow.bpmn" width="600" height="350"}

## Large View for Detailed Analysis

:::bpmn{src="../../../platforms/acl/acl-workflow.bpmn" width="1200" height="800"}
Large format view suitable for detailed process analysis and workflow understanding.
:::

## Features Demonstrated

- **Leaf syntax**: `::bpmn{}` for simple embedding
- **Container syntax**: `:::bpmn{}:::` for content with descriptions
- **Multiple dimensions**: Responsive sizing for different use cases
- **BPMN element analysis**: Automatic detection of workflow components
- **Visual previews**: Sophisticated diagram previews with ORNL theming
- **Ready for post-processing**: Embedded BPMN XML for future SVG generation

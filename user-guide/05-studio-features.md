# Studio Features

Orion Studio is a powerful environment for creating, managing, and executing complex projects with visual workflows.

## Accessing Studio

1. Click on the "Studio" tab in the main navigation panel
2. If you don't see the Studio tab, you may need to enable it in Settings > Features
3. The Studio dashboard will open, showing your existing studio projects

## Creating a Studio Project

### Starting a New Studio Project
1. In the Studio dashboard, click the "New Project" button
2. Give your studio project a name (e.g., "Data Analysis Pipeline" or "Document Processing Workflow")
3. Select a template if available, or choose "Blank Studio Project"
4. Click "Create" to initialize your studio project

### Studio Project Structure
- Each studio project contains interconnected nodes that represent different operations
- Nodes can include data processing, file operations, AI analysis, and more
- Connections between nodes define the flow of data and operations
- You can execute the entire workflow or run individual nodes

## Working with Studio Nodes

### Adding Nodes
1. Right-click on the studio canvas
2. Select from the available node types:
   - **Input Nodes**: For loading data or files
   - **Processing Nodes**: For transforming or analyzing data
   - **Output Nodes**: For saving results or exporting data
   - **AI Nodes**: For AI-powered operations
   - **Utility Nodes**: For common operations like filtering or sorting

### Connecting Nodes
1. Drag from the output connector (right side) of one node
2. Release on the input connector (left side) of another node
3. The connection will show the flow of data between nodes
4. You can disconnect by clicking the connection and pressing Delete

### Configuring Nodes
1. Double-click on a node to open its configuration panel
2. Set the parameters according to your needs
3. Some nodes will have previews to help you verify the configuration
4. Click "Save" to apply the configuration

## Running Studio Workflows

### Executing the Entire Workflow
1. Click the "Run All" button in the top toolbar
2. Orion will execute nodes in the correct order based on connections
3. Monitor the execution status of each node
4. Results will be displayed in the output panel

### Running Individual Nodes
1. Right-click on a specific node
2. Select "Run Node" from the context menu
3. This is useful for testing or re-running specific operations

### Stopping Execution
- Click the "Stop" button to halt ongoing execution
- This is helpful if you notice an error or want to modify the workflow

## Studio Templates

### Using Pre-built Templates
Orion comes with several studio templates:
- **Data Analysis**: For processing and analyzing datasets
- **Document Processing**: For batch processing documents
- **Code Generation**: For automated code creation workflows
- **Research Assistant**: For systematic research tasks

### Custom Templates
- Save your own studio projects as templates for future use
- Share templates with team members
- Import templates created by others

## Managing Studio Projects

### Saving and Loading
- Studio projects are automatically saved as you work
- Use "File > Save As" to create copies of your projects
- Load existing projects with "File > Open"

### Sharing Studio Projects
- Export studio projects as template files
- Share the exported file with others who have Orion
- Import shared templates via "File > Import"

## Best Practices

- Start with simple workflows and gradually increase complexity
- Use descriptive names for nodes to make workflows easier to understand
- Test individual nodes before running the entire workflow
- Document your workflows by adding note nodes explaining complex sections
- Regularly save versions of your studio projects

## Troubleshooting

**Issue**: Studio tab is not visible
**Solution**: Go to Settings > Features and enable the Studio feature

**Issue**: Nodes are not connecting properly
**Solution**: Ensure you're connecting compatible node types and that the data formats match

**Issue**: Workflow execution stops unexpectedly
**Solution**: Check the logs for error messages and verify node configurations

Next: [Specialist Features](06-specialist-features.md)
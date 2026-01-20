# Advanced Referencing System User Guide

## Overview

The Advanced Referencing System allows you to explicitly tell Orion which capabilities to use for your tasks. Instead of letting Orion guess, you can directly reference specific skills, specialists, studio features, tools, and tool categories using the familiar `@` command.

## How It Works

When you reference a capability, Orion receives clear instructions to prioritize that specific functionality. This gives you fine-grained control over how Orion approaches your request.

## Available Reference Types

### 1. Skills (@skill)
Reference specific agent skills that Orion has learned.

**Examples:**
- `@search-specialist` - Use the search methodology skill
- `@data-analyst` - Apply data analysis techniques
- `@writing-assistant` - Use writing enhancement skills

**When to use:** When you want Orion to follow a specific learned methodology or approach.

### 2. Specialists (@specialist)  
Reference specialist analysis tabs.

**Available Specialists:**
- `@data-analyst` - Statistical analysis and data interpretation
- `@project-structure` - Project organization and architecture analysis

**When to use:** When you want Orion to engage a specific analytical perspective or open a dedicated analysis interface.

### 3. Studio Features (@studio)
Reference visualization and creative output types.

**Available Visualizations (17 types):**
- `@mindmap` - Visual concept organization
- `@chart` - Data visualization charts
- `@slides` - Presentation slides
- `@timeline` - Chronological displays
- `@quiz` - Interactive quizzes
- `@flashcard` - Study flashcards
- `@knowledge-graph` - Entity relationship diagrams
- `@literature-review` - Multi-source synthesis
- `@summary` - Structured document summaries
- `@concept-map` - Novak-style concept mapping
- `@decision-matrix` - Weighted decision analysis
- `@argument-map` - Logical argument visualization
- `@infographic` - Visual data storytelling
- `@cornell` - Cornell note format
- `@zettelkasten` - Atomic linked notes
- `@mermaid` - Code-based diagrams
- `@document-structure` - Document structure mapping

**When to use:** When you want Orion to create a specific type of visual output that will automatically open in Studio.

### 4. Tools (@tool)
Reference specific tools by name for precise control.

**Examples:**
- `@table_extract` - Extract data from spreadsheets
- `@git_commit` - Commit changes to version control
- `@tavily_search` - Perform AI-optimized web search
- `@readFile` - Read file contents
- `@create_word_document` - Generate Word documents

**When to use:** When you know exactly which tool Orion should use for your task.

### 5. Tool Categories (@category)
Reference entire categories of tools to guide Orion's approach.

**Available Categories (14):**
- `@file_operations` - File system tools (create, read, write, delete)
- `@search_web` - Web search tools (Google, Tavily, Perplexity)
- `@search_academic` - Scholarly research tools
- `@data_analysis` - Data processing and analysis tools
- `@document_creation` - Office document generation
- `@visualization` - Charts and graphing tools
- `@context_management` - Memory and checkpoint tools
- `@cad_3d` - 3D modeling tools
- `@git` - Version control operations
- `@subagents` - Task delegation tools
- `@planning` - Task planning and tracking
- `@scratchpad` - Temporary workspace tools
- `@studio` - Studio creation tools
- `@other` - Miscellaneous tools

**When to use:** When you want to influence Orion's tool selection without specifying exact tools.

## How to Use

### Basic Usage
1. Type `@` in the chat input
2. Select the reference type from the menu
3. Choose the specific capability you want
4. Complete your message normally

### Examples

**Research Task:**
```
@search-specialist Find recent papers on machine learning ethics
```

**Data Analysis:**
```
@data-analyst @table_extract Analyze this sales data and create insights
```

**Visualization:**
```
@mindmap Show the relationship between climate change factors
```

**Tool-Specific:**
```
@tavily_search What are the latest developments in quantum computing?
```

**Category Guidance:**
```
@data_analysis Help me understand this dataset
```

## Visual Indicators

Referenced capabilities appear as colored chips in your message:
- 🟡 **Yellow**: Skills (flash icon)
- 🟦 **Cyan**: Specialists (analytics icon)  
- 🟣 **Purple**: Studio features (easel icon)
- 🟥 **Rose**: Tools (construction icon)
- 🔵 **Indigo**: Categories (grid icon)

These chips can be removed by clicking the × button if you change your mind.

## Best Practices

### When to Reference Capabilities
- **Skills**: When you want a specific methodology applied
- **Specialists**: When you need expert-level analysis in a domain
- **Studio**: When you want visual outputs or creative presentations
- **Tools**: When you know exactly what function to use
- **Categories**: When you want to guide tool selection without being specific

### Combining References
You can combine multiple references in one message:
```
@search-specialist @academic_search Find peer-reviewed studies on this topic
```

### When NOT to Reference
- For simple questions that don't require special capabilities
- When you want Orion to choose the best approach organically
- For general conversation or brainstorming

## Troubleshooting

### Reference Not Found
If a capability doesn't appear in the menu:
- Check that the capability is enabled/available
- Try typing part of the name to filter the list
- Some capabilities may require specific conditions (API keys, etc.)

### Capability Not Working as Expected
- Orion will still use its judgment to apply the capability appropriately
- The reference is a strong hint, not a rigid command
- Provide clear context in your message about what you want to achieve

## Tips for Better Results

1. **Be specific** about what you want to accomplish
2. **Combine references** when multiple capabilities would help
3. **Use categories** when you're unsure of exact tools but know the domain
4. **Experiment** with different combinations to see what works best
5. **Provide context** - the more Orion understands your goal, the better it can apply the referenced capabilities

## Getting Started

Try these beginner examples:

1. `@mindmap Explain how a computer works` - Creates a visual breakdown
2. `@search-specialist Find information about renewable energy` - Uses search methodology  
3. `@data-analyst What insights can you find in this data?` - Engages analytical specialist
4. `@table_extract Help me understand this spreadsheet` - Uses data extraction tools
5. `@file_operations Can you organize these files?` - Guides toward file management tools

The Advanced Referencing System puts powerful control directly in your hands. Use it to shape Orion's approach and get exactly the results you need!

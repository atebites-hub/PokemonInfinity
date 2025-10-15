# Documentation Guidelines

This document defines documentation practices for Ultimate Pokémon, ensuring code maintainability and AI agent comprehension. Documentation serves as the living knowledge base for the project.

## Guidelines for Filling Out This Template
- Replace placeholders with project-specific details as needed.  
- Choose documentation tools that integrate with the development environment (e.g., JSDoc, Sphinx, rustdoc).  
- Set up automated documentation generation where possible.  
- Establish documentation review processes and quality metrics.  
- Store this file at `/docs/agents/documentation_guidelines.md`; link to `/docs/agents/file_structure_doc.md` for doc locations.

## Documentation Structure
- `/docs/agents/`: Context boundary documents (AI agent knowledge base)  
  - Files: `project_requirements_doc.md`, `app_flow_doc.md`, `tech_stack_doc.md`, `client_guidelines.md`, `server_structure_doc.md`, `implementation_plan.md`, `file_structure_doc.md`, `testing_guidelines.md`, this file.  
- `/docs/code/`: Per-module documentation with Mermaid diagrams and API references  
  - Integrate with auto-generation tools (e.g., JSDoc/Sphinx/rustdoc) where appropriate.  
- `/docs/tests/`: Test documentation and coverage reports  
  - Files: `unit.md`, `security.md`, `integration.md`, `performance.md`.  
- `/docs/api/`: API documentation (if applicable)  
  - OpenAPI/Swagger specs, endpoint documentation.

## Code Documentation Standards

### Docstring Format
Use language-specific standards that integrate with documentation tools:

**JavaScript/TypeScript (JSDoc)**:
```javascript
/**
 * [Brief description of function purpose]
 * @param {type} param - Parameter description
 * @returns {type} Return value description
 * @throws {ErrorType} When error occurs
 * @example
 * const result = functionName(input);
 */
function functionName(param) {
  // Implementation
}
```

**Python (Google Style)**:
```python
def function_name(param: type) -> return_type:
    """[Brief description of function purpose]
    
    Args:
        param: Parameter description
        
    Returns:
        Return value description
        
    Raises:
        ErrorType: When error occurs
        
    Example:
        >>> result = function_name(input)
    """
    # Implementation
```

### Automated Generation Setup
- JavaScript: `npm install --save-dev jsdoc`  
- Python: `pip install sphinx sphinx-autodoc-typehints`  
- Rust: built-in with `cargo doc`

### Module Documentation Template
Each `/docs/code/[module].md` should include:
- Overview and purpose  
- Mermaid architecture diagram  
- API reference table  
- Usage examples  
- Dependencies and testing info

### Quality Gates
- Coverage: [X]% of public functions documented  
- Freshness: documentation updated within [timeframe] of code changes  
- Accuracy: no broken links or outdated examples  
- Completeness: all modules have corresponding documentation files

## Governance Documentation Standards
- Keep `/docs/agents/` documents code-free; reference examples from `/docs/code/`.  
- Use Mermaid diagrams in governance docs for flows and architecture where helpful.  
- Cross-link to the PRD as the source of truth for scope, features, and constraints.

## Workflow & Review
1. Propose: draft or update docs in the appropriate location.  
2. Review: self → technical → UX → project lead.  
3. Merge: ensure CI doc checks (links/sections) pass.  
4. Maintain: update promptly with code changes and sprint outcomes.

## Metrics & Maintenance
- Metrics: completeness, accuracy, freshness, usage analytics.  
- Cadence: sprint reviews, quarterly audits, and release notes.  
- Ownership: each doc lists an owner (implicit: area lead) responsible for updates.

## Troubleshooting Documentation
- Common issues: outdated info, missing context, unclear instructions, broken links.  
- Fix flow: identify → compare with PRD/code → apply targeted edit → verify with peer review.

## Culture & Best Practices
- Documentation-first mindset; small, iterative improvements.  
- Avoid duplication; link to authoritative sources.  
- Prefer concise, scannable formats over long prose.  
- Clearly state assumptions and known issues.
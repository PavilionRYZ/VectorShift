import { useState, useRef, useEffect } from 'react';
import { Position, useUpdateNodeInternals } from 'reactflow';
import { useStore } from '../store';
import { BaseNode } from './baseNode';

export const ConditionNode = ({ id, data }) => {
    const [conditionText, setConditionText] = useState(data?.condition || '{{input}} > 0');
    const updateNodeField = useStore((state) => state.updateNodeField);
    const textareaRef = useRef(null);
    const updateNodeInternals = useUpdateNodeInternals();

    const handleConditionChange = (e) => {
        const value = e.target.value;
        setConditionText(value);
        updateNodeField(id, 'condition', value);
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    };

    // Parse variables similar to TextNode
    const variables = [];
    const regex = /\{\{\s*([a-zA-Z_$][0-9a-zA-Z_$]*)\s*\}\}/g;
    let match;
    while ((match = regex.exec(conditionText)) !== null) {
        variables.push(match[1]);
    }
    const uniqueVariables = [...new Set(variables)];

    const inputHandles = uniqueVariables.map((varName) => ({
        type: 'target',
        position: Position.Left,
        id: `${id}-input-${varName}`,
    }));

    const outputHandles = [
        { type: 'source', position: Position.Right, id: `${id}-true` },
        { type: 'source', position: Position.Right, id: `${id}-false` },
    ];

    const handles = [...inputHandles, ...outputHandles];

    useEffect(() => {
        updateNodeInternals(id);
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [conditionText, updateNodeInternals, id]);

    return (
        <BaseNode id={id} title="Condition" handles={handles}>
            <label className="block">
                Condition:
                <textarea
                    ref={textareaRef}
                    value={conditionText}
                    onChange={handleConditionChange}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-1 resize-none nodrag"
                    rows={1}
                />
            </label>
        </BaseNode>
    );
};
import { useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import { BaseNode } from './baseNode';

export const SplitNode = ({ id, data }) => {
    const [separator, setSeparator] = useState(data?.separator || ', ');
    const updateNodeField = useStore((state) => state.updateNodeField);

    const handleSeparatorChange = (e) => {
        const value = e.target.value;
        setSeparator(value);
        updateNodeField(id, 'separator', value);
    };

    const handles = [
        { type: 'target', position: Position.Left, id: `${id}-text` },
        { type: 'source', position: Position.Right, id: `${id}-part1` },
        { type: 'source', position: Position.Right, id: `${id}-part2` },
    ];

    return (
        <BaseNode id={id} title="Split" handles={handles}>
            <label className="block">
                Separator:
                <input
                    type="text"
                    value={separator}
                    onChange={handleSeparatorChange}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-1"
                />
            </label>
        </BaseNode>
    );
};
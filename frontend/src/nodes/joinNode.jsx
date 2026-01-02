import { useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import { BaseNode } from './baseNode';

export const JoinNode = ({ id, data }) => {
    const [separator, setSeparator] = useState(data?.separator || ', ');
    const updateNodeField = useStore((state) => state.updateNodeField);

    const handleSeparatorChange = (e) => {
        const value = e.target.value;
        setSeparator(value);
        updateNodeField(id, 'separator', value);
    };

    const handles = [
        { type: 'target', position: Position.Left, id: `${id}-text1` },
        { type: 'target', position: Position.Left, id: `${id}-text2` },
        { type: 'source', position: Position.Right, id: `${id}-result` },
    ];

    return (
        <BaseNode id={id} title="Join" handles={handles}>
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
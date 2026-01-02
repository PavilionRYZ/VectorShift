import { useState } from 'react';
import { Position } from 'reactflow';
import { useStore } from '../store';
import { BaseNode } from './baseNode';

export const DelayNode = ({ id, data }) => {
    const [delayMs, setDelayMs] = useState(data?.delayMs || 1000);
    const updateNodeField = useStore((state) => state.updateNodeField);

    const handleDelayChange = (e) => {
        const value = e.target.value;
        setDelayMs(value);
        updateNodeField(id, 'delayMs', value);
    };

    const handles = [
        { type: 'target', position: Position.Left, id: `${id}-input` },
        { type: 'source', position: Position.Right, id: `${id}-output` },
    ];

    return (
        <BaseNode id={id} title="Delay" handles={handles}>
            <label className="block">
                Delay (ms):
                <input
                    type="number"
                    value={delayMs}
                    onChange={handleDelayChange}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm p-1"
                />
            </label>
        </BaseNode>
    );
};
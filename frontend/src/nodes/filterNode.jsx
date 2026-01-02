import { useState } from 'react';
import { BaseNode } from './baseNode';

export const FilterNode = ({ id, data }) => {
    const [condition, setCondition] = useState(data?.condition || '');

    return (
        <BaseNode
            title="Filter"
            targetHandles={[{ id: `${id}-input` }]}
            sourceHandles={[
                { id: `${id}-true` },
                { id: `${id}-false` }
            ]}
            color="bg-orange-600"
        >
            <label className="block text-sm">
                Condition:
                <input
                    type="text"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50 bg-gray-700 text-white nodrag"
                />
            </label>
        </BaseNode>
    );
};
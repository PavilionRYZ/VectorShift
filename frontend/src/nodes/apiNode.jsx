import { useState } from 'react';
import { BaseNode } from './baseNode';

export const APINode = ({ id, data }) => {
    const [url, setUrl] = useState(data?.url || '');

    return (
        <BaseNode
            title="API"
            sourceHandles={[{ id: `${id}-response` }]}
            color="bg-cyan-600"
        >
            <label className="block text-sm">
                URL:
                <input
                    type="text"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50 bg-gray-700 text-white nodrag"
                />
            </label>
        </BaseNode>
    );
};
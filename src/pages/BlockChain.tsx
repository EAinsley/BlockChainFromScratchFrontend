import { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import StatusBlock from "../components/StatusBlock";
import MineBlock from "../components/MineBlock";
import type { BlockData, BlockchainResponse } from "../types";
import { API_BASE_URL } from "../config";

export default function BlockchainPage() {
  const [blocks, setBlocks] = useState<BlockData[]>([]);
  const [target, setTarget] = useState(16);

  useEffect(() => {
    const fetchChain = async () => {
      const res = await fetch(`${API_BASE_URL}/blockchain`);
      const json: BlockchainResponse = await res.json();
      setBlocks(json.blocks);
      setTarget(json.target);
    };
    fetchChain();
  }, []);

  const handleMine = async (
    payload: string,
    nonce: number,
    index: number,
    prev_hash: string,
  ) => {
    await fetch(`${API_BASE_URL}/blockchain`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ payload, nonce, index, prev_hash }),
    });
    // TODO: Now it's reload the whole page, but I want it only refresh the blocks.
    window.location.reload();
  };

  return (
    <Box sx={{ maxWidth: 1000, mx: "auto", mt: 4 }}>
      <Typography variant="h5" gutterBottom>
        Blockchain (Target: {target})
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          gap: 2,
          p: 2,
          backgroundColor: "#e0f7fa",
        }}
      >
        {blocks &&
          blocks.map((block) => (
            <StatusBlock key={block.index} block={block} />
          ))}
      </Box>

      <MineBlock
        nextIndex={blocks ? blocks.length : 0}
        target={target}
        prev_hash={
          blocks && blocks.length > 0
            ? blocks[blocks.length - 1].hash
            : "0".repeat(32)
        }
        onMine={handleMine}
      />
    </Box>
  );
}

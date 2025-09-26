import React from "react";
import { Link } from "react-router-dom";

import { Button } from "@/components/ui/button";

export const Error403: React.FC = () => {
  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>403 - Unauthorized</h1>
      <p>You do not have permission to view this page.</p>
      <Button variant="link">
        <Link to="/">Go to Home</Link>
      </Button>
    </div>
  );
};

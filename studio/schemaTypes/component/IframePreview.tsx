import React from "react";

interface IframePreviewProps {
  url: string;
  height: number;
}

const IframePreview: React.FC<IframePreviewProps> = ({ url, height }) => {
  return <iframe src={url} width="100%" height={`${height}px`} />;
};

export default IframePreview;

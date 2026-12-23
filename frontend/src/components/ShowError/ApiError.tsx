interface ApiErrorProps {
  error?: string;
}

export default function ApiError  ({ error }: ApiErrorProps)  {
  if (!error) return null;

  return <p className="error">{error}</p>;
};
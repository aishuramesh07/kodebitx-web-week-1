
type BadgeProps = {
  children: React.ReactNode;
};

export default function Badge({ children }: BadgeProps) {
  return (
    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium">
      {children}
    </span>
  );
}

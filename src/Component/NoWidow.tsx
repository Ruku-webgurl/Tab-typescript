import React from "react";

type NoWidowProps = {
    children: string;
    className?: string;
    as?: React.ElementType;
};

const NoWidow: React.FC<NoWidowProps> = ({ children, className, as = "span" }) => {
    const Tag: React.ElementType = as as React.ElementType;

    if (!children) return <Tag className={className}>{children}</Tag>;

    const parts = children.trim().split(/\s+/);
    if (parts.length < 2) return <Tag className={className}>{children}</Tag>;

    const last = parts.pop();
    const first = parts.join(" ");

    return (
        <Tag className={className}>
            {first}
            {"\u00A0"}
            {last}
        </Tag>
    );
};

export default NoWidow;

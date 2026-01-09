// Simple renderer for Strapi blocks content
export default function BlocksRenderer({ content }: { content: any }) {
  if (!content || !Array.isArray(content)) {
    return null;
  }

  return (
    <>
      {content.map((block: any, index: number) => {
        switch (block.type) {
          case 'paragraph':
            return (
              <p key={index} className="mb-4">
                {block.children?.map((child: any, childIndex: number) => {
                  if (child.type === 'text') {
                    let text = child.text;
                    if (child.bold) {
                      return <strong key={childIndex}>{text}</strong>;
                    }
                    if (child.italic) {
                      return <em key={childIndex}>{text}</em>;
                    }
                    return text;
                  }
                  return null;
                })}
              </p>
            );

          case 'heading':
            const HeadingTag = `h${block.level}` as keyof JSX.IntrinsicElements;
            return (
              <HeadingTag key={index} className={`font-bold mb-4 mt-6 ${
                block.level === 1 ? 'text-4xl' :
                block.level === 2 ? 'text-3xl' :
                block.level === 3 ? 'text-2xl' :
                block.level === 4 ? 'text-xl' :
                'text-lg'
              }`}>
                {block.children?.map((child: any) => child.text).join('')}
              </HeadingTag>
            );

          case 'list':
            const ListTag = block.format === 'ordered' ? 'ol' : 'ul';
            return (
              <ListTag key={index} className={`mb-4 ${block.format === 'ordered' ? 'list-decimal' : 'list-disc'} list-inside`}>
                {block.children?.map((item: any, itemIndex: number) => (
                  <li key={itemIndex} className="mb-2">
                    {item.children?.map((child: any) => child.text).join('')}
                  </li>
                ))}
              </ListTag>
            );

          case 'quote':
            return (
              <blockquote key={index} className="border-l-4 border-primary-500 pl-4 italic my-6 text-gray-700">
                {block.children?.map((child: any) => child.text).join('')}
              </blockquote>
            );

          case 'code':
            return (
              <pre key={index} className="bg-gray-100 p-4 rounded-lg overflow-x-auto mb-4">
                <code>{block.children?.map((child: any) => child.text).join('')}</code>
              </pre>
            );

          default:
            return null;
        }
      })}
    </>
  );
}

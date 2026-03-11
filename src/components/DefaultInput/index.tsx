type DefaultInputProps = {
  id: string;
  labelText: string;
} & React.ComponentProps<"input">;

export function DefaultInput({
  id,
  type,
  labelText,
  ...rest
}: DefaultInputProps) {
  return (
    <>
      {/* isso é um cóndição se tiver mostre o labeltext, se não ele n]ao faz nada. */}
      {/* {labelText && <label htmlFor={id}>{labelText}</label>} */}
      <label htmlFor={id}>{labelText}</label>
      <input id={id} type={type} {...rest} />
    </>
  );
}

import { Form } from "react-bootstrap";
import type { FieldValues, Path, UseFormRegister } from "react-hook-form";

// Keep the field name limited to fields in the form.
type InputProps<TFieldValue extends FieldValues> = {
  label: string;
  name: Path<TFieldValue>;
  type?: string;
  register: UseFormRegister<TFieldValue>;
  error?: string;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
  formText?: string;
  success?: string;
  disabled?: boolean;
};

const Input = <TFieldValue extends FieldValues>({
  label,
  name,
  type = "text",
  register,
  error,
  onBlur,
  formText,
  success,
  disabled,
}: InputProps<TFieldValue>) => {

  const { onBlur: rhfOnBlur, ...registerProps } = register(name);

  // Keep React Hook Form's blur handler when a custom one is used.
  const onBlurHandler = (e: React.FocusEvent<HTMLInputElement>) => {
    onBlur?.(e);
    rhfOnBlur(e);
  };

  return (
    <Form.Group className="mb-3" controlId={name}>
      <Form.Label>{label}</Form.Label>
      {/* Register this input with React Hook Form. */}
      <Form.Control
        isInvalid={Boolean(error)}
        isValid={Boolean(success)}
        type={type}
        disabled={disabled}
        {...registerProps}
        onBlur={onBlurHandler}
      />
      {/* Show the matching validation message below the input. */}
      <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
      <Form.Control.Feedback type="valid">{success}</Form.Control.Feedback>
      {formText && <Form.Text muted>{formText}</Form.Text>}
    </Form.Group>
  );
};

export default Input;

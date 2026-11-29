import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Col, Form, Row } from "react-bootstrap";
import { useForm, type SubmitHandler } from "react-hook-form";
import { Heading } from "@components/common";
import { Input } from "@components/forms";
import { signInSchema, type signInType } from "@validations/signInSchema";

const Login = () => {
  // Run the Zod checks when a field loses focus.
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<signInType>({
    mode: "onBlur",
    resolver: zodResolver(signInSchema),
  });

  // This runs only after the form passes validation.
  const submitForm: SubmitHandler<signInType> = (data) => {
    console.log(data);
  };

  return (
    <>
      <Heading title="User Login" />
      <Row>
        <Col xs={12} md={{ span: 6, offset: 3 }}>
          <Form onSubmit={handleSubmit(submitForm)}>
            {/* register connects each input, and errors provides its message. */}
            <Input
              label="Email address"
              name="email"
              register={register}
              error={errors.email?.message}
            />
            <Input
              label="Password"
              name="password"
              type="password"
              register={register}
              error={errors.password?.message}
            />
            <Button className="text-white" type="submit" variant="info">
              Submit
            </Button>
          </Form>
        </Col>
      </Row>
    </>
  );
};

export default Login;

import Container from "@/components/common/container";

const Page = () => {
  return (
    <>
      <Container className="py-16 bg-green-500">
        <div className="bg-red-500">
          <h1 className="text-3xl font-bold text-center">
            Welcome to the Home Page
          </h1>
          <p className="text-center mt-4">
            This is the main landing page of the application.
          </p>
        </div>
      </Container>
      <Container fullWidth className="py-16 bg-green-500">
        <div className="bg-red-500">
          <h1 className="text-3xl font-bold text-center">
            Welcome to the Home Page
          </h1>
          <p className="text-center mt-4">
            This is the main landing page of the application.
          </p>
        </div>
      </Container>
    </>
  );
};

export default Page;

import { Field, Form, Formik } from "formik";
import * as Yup from "yup";
import { Loader2Icon } from "lucide-react";

import CustomInput from "@/components/utility/custom-input";
import CustomTextarea from "@/components/utility/custom-textarea";
import { type FormiKInputFieldProps } from "@/utility/types";

export const mailValidationSchema = Yup.object({
  email: Yup.string().email("Invalid email").required("Email required"),
  name: Yup.string().required("Name required"),
  message: Yup.string().required("Message required"),
});

export type ContactFormValues = Yup.InferType<typeof mailValidationSchema>;

export type FormFields = {
  name: keyof ContactFormValues;
  label: string;
  type: "text" | "email";
  fieldType: "text" | "textarea";
  placeholder: string;
};

const FormFieldsData: FormFields[] = [
  {
    name: "name",
    label: "Name",
    type: "text",
    fieldType: "text",
    placeholder: "Name",
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    fieldType: "text",
    placeholder: "you@example.com",
  },
  {
    name: "message",
    label: "Message",
    type: "text",
    fieldType: "textarea",
    placeholder: "Message",
  },
];

const initialFormValues: ContactFormValues = {
  email: "",
  name: "",
  message: "",
};

export interface ContactFormProps {
  isSubmitting: boolean;
  // eslint-disable-next-line
  handleSubmit: (values: ContactFormValues) => Promise<void>;
}

export default function ContactForm({
  isSubmitting,
  handleSubmit,
}: ContactFormProps) {
  return (
    <Formik
        initialValues={initialFormValues}
        validationSchema={mailValidationSchema}
        onSubmit={handleSubmit}
        validateOnChange
      >
        <Form className="contact-form-fields">
          {FormFieldsData.map((form) => (
            <div key={form.name} className={`contact-form-field${form.fieldType === "textarea" ? " contact-form-message" : ""}`}>
                <label
                  htmlFor={form.name}
                  className="contact-form-label"
                >
                  {form.label}
                </label>
              <div>
                <Field name={form.name}>
                  {({ field, meta }: FormiKInputFieldProps<string>) =>
                    form.fieldType === "text" ? (
                      <>
                        <CustomInput
                          id={form.name}
                          {...field}
                          type={form.type}
                          placeholder={form.placeholder}
                          autoComplete={form.name === "email" ? "email" : form.name === "name" ? "name" : "off"}
                          aria-invalid={Boolean(meta.touched && meta.error)}
                          aria-describedby={meta.touched && meta.error ? `${form.name}-error` : undefined}
                        />
                        {Boolean(meta.touched && meta.error) && (
                          <span id={`${form.name}-error`} className="contact-field-error">
                            {meta.error}
                          </span>
                        )}
                      </>
                    ) : (
                      <>
                        <CustomTextarea
                          id={form.name}
                          {...field}
                          placeholder={form.placeholder}
                          rows={4}
                          aria-invalid={Boolean(meta.touched && meta.error)}
                          aria-describedby={meta.touched && meta.error ? `${form.name}-error` : undefined}
                        />
                        {Boolean(meta.touched && meta.error) && (
                          <span id={`${form.name}-error`} className="contact-field-error">
                            {meta.error}
                          </span>
                        )}
                      </>
                    )
                  }
                </Field>
              </div>
            </div>
          ))}
          <button
            aria-label="Send message"
            type="submit"
            className="contact-submit-button"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <div className="inline-flex items-center space-x-2">
                <Loader2Icon className="animate-spin" size={16} />
                <span>Sending</span>
              </div>
            ) : (
              <span>Send message <span aria-hidden="true">↗</span></span>
            )}
          </button>
        </Form>
    </Formik>
  );
}

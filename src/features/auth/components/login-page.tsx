import { zodResolver } from "@hookform/resolvers/zod";
import { useSetAtom } from "jotai";
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";

import { AuthRepository } from "../api";
import { authAtom } from "../atoms";

const formSchema = z.object({
  pesel: z.string().min(11, {
    message: "PESEL musi mieć co najmniej 11 znaków.",
  }),
});

export const LoginPage: React.FC = () => {
  const { mutateAsync: login, isPending, error } = AuthRepository.useLoginApi();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
  });
  const setAuth = useSetAtom(authAtom);

  const onSubmit = async (data: z.infer<typeof formSchema>) => {
    const response = await login(data);
    setAuth(response);
  };

  return (
    <div>
      <h1>Logowanie</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <FormField
            control={form.control}
            name="pesel"
            render={({ field }) => (
              <FormItem>
                <FormLabel>PESEL</FormLabel>
                <FormControl>
                  <Input placeholder="Wprowadź swój PESEL" {...field} />
                </FormControl>
                <FormDescription>
                  Proszę wprowadzić numer PESEL.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit" disabled={isPending}>
            {isPending ? "Logowanie..." : "Zaloguj się"}
          </Button>
          {error != null && <p>{error.message}</p>}
        </form>
      </Form>
    </div>
  );
};

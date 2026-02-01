"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { tourService, type Tour } from "@/lib/api/services/tours";

export const useTours = () => {
  return useQuery({
    queryKey: ["tours"],
    queryFn: tourService.list,
  });
};

export const useTour = (id: number) => {
  return useQuery({
    queryKey: ["tours", id],
    queryFn: () => tourService.getById(id),
    enabled: !!id,
  });
};

export const useCreateTour = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tourService.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tours"] });
    },
  });
};

export const useUpdateTour = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<Tour> }) =>
      tourService.update(id, data),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["tours"] });
      if (data) {
        queryClient.invalidateQueries({ queryKey: ["tours", data.id] });
      }
    },
  });
};

export const useDeleteTour = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: tourService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["tours"] });
    },
  });
};

export const useUpdateTourStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: Tour["status"] }) =>
      tourService.updateStatus(id, status),
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["tours"] });
      if (data) {
        queryClient.invalidateQueries({ queryKey: ["tours", data.id] });
      }
    },
  });
};

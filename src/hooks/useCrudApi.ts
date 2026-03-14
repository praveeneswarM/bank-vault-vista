import { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";

interface CrudService {
  getAll: () => Promise<any>;
  create: (data: any) => Promise<any>;
  update: (data: any) => Promise<any>;
  delete: (id: string) => Promise<any>;
}

export function useCrudApi<T>(service: CrudService, entityName: string) {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await service.getAll();
      setData(Array.isArray(res.data) ? res.data : []);
    } catch {
      toast.error(`Failed to load ${entityName}s`);
      setData([]);
    } finally {
      setLoading(false);
    }
  }, [service, entityName]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const create = async (item: any) => {
    setSaving(true);
    try {
      await service.create(item);
      toast.success(`${entityName} created successfully`);
      await fetchData();
      return true;
    } catch {
      toast.error(`Failed to create ${entityName}`);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const update = async (item: any) => {
    setSaving(true);
    try {
      await service.update(item);
      toast.success(`${entityName} updated successfully`);
      await fetchData();
      return true;
    } catch {
      toast.error(`Failed to update ${entityName}`);
      return false;
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    try {
      await service.delete(id);
      toast.success(`${entityName} deleted successfully`);
      await fetchData();
      return true;
    } catch {
      toast.error(`Failed to delete ${entityName}`);
      return false;
    }
  };

  return { data, loading, saving, create, update, remove, refetch: fetchData };
}

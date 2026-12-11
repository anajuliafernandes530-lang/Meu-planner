import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

// Dados do seu projeto Supabase
const SUPABASE_URL = "https://iqhgusfoavptqwsqnpcj.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_B9RPwTW1yw7a2kzMG1Z3gA_tVUufPrP";

// Cria a conexão com o Supabase
export const supabase = createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
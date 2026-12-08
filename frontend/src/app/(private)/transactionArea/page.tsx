"use client";
import { HeaderComponent } from "@/components/headerComponent";
import { ModalComponent } from "@/components/modalComponent";
import { TransactionComponent } from "@/components/transactionComponent";
import useTransaction from "@/hooks/transactionHooks/useTransaction";
import useUserArea from "@/hooks/userHooks/useUserArea";
import { realFormated } from "@/utils/formated";

import {
  Button,
  FormControl,
  FormControlLabel,
  InputLabel,
  MenuItem,
  Select,
  Switch,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { Controller } from "react-hook-form";

const TransactionArea = () => {
  const area = useUserArea();
  const transactionArea = useTransaction();
  const [teste, setTest] = useState(false)

  useEffect(() => {
    transactionArea.getUsersList();
    transactionArea.getTransactionsApi();
  }, []);
  return (
    <>
      {area.isAuthenticated && area.getUser && (
        <div className="mx-auto w-screen flex flex-col">
          <div>
            <HeaderComponent
              name={area.getUser?.name as string}
              avatar={area.PhotoPreview}
            ></HeaderComponent>
          </div>
          <div
            className="flex flex-col items-center h-120 justify-around
           gap-3 flex-1"
          >
            <div className="flex flex-col p-2 mx-auto">
              <Typography
                variant="h5"
                sx={{ fontWeight: "bold", color: "primary.main" }}
              >
                Adicionar Conta
              </Typography>
            </div>
            <div className="mx-auto p-3 flex flex-col items-center gap-3">
              <form
                className="flex flex-col mx-auto gap-3 lg:grid lg:grid-cols-2 lg:gap-4"
                onSubmit={transactionArea.handleSubmit(
                  transactionArea.enviarForm,
                )}
              >
                <TextField
                  {...transactionArea.register("name")}
                  type="text"
                  placeholder="Nome da despesa"
                  label="Nome da despesa"
                  error={!!transactionArea.errors.name}
                  helperText={transactionArea.errors.name?.message}
                />
                <TextField
                  {...transactionArea.register("categoryName")}
                  type="text"
                  placeholder="Categoria"
                  label="Categoria"
                  error={!!transactionArea.errors.categoryName}
                  helperText={transactionArea.errors.categoryName?.message}
                />
                <FormControl variant="outlined">
                  <InputLabel id="Responsavel">Responsavel</InputLabel>
                  <Select
                    label="responsavel"
                    labelId="responsavel"
                    defaultValue={""}
                    {...transactionArea.register("responsavel")}
                  >
                    {transactionArea.userList.map((i, index) => (
                      <MenuItem
                        key={index}
                        value={`${i.id}`}
                      >{`${i.name}`}</MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <Controller
                  name="total"
                  control={transactionArea.control}
                  render={({ field: { onChange, value } }) => (
                    <TextField
                      type="text"
                      value={realFormated(value as number || 0)}
                      onChange={(e) => {
                        const numero = e.target.value.replace(/\D/g, "");
                        onChange(Number(numero) / 100);
                      }}
                      placeholder="Valor Total R$"
                      label="Valor Total R$"
                      error={!!transactionArea.errors.total}
                      helperText={transactionArea.errors.total?.message}
                    />
                  )}
                />

                <TextField
                  {...transactionArea.register("dtVencimento")}
                  type="date"
                  placeholder="Data de Vencimento"
                  error={!!transactionArea.errors.dtVencimento}
                  helperText={transactionArea.errors.dtVencimento?.message}
                />
                
                <div className="flex items-center">
                  <p>Compra parcelada?</p>
                  <Switch onChange={(e) => {
                    if(e.target.checked){
                      setTest(true)
                    }else{
                      setTest(false)
                      transactionArea.resetField('parcelaAtual')
                      transactionArea.resetField('totalParcelas')
                    }
                  } } />
                </div>
                  
                {teste &&   (
                <>
                <TextField
                  {...transactionArea.register("totalParcelas")}
                  type="text"
                  placeholder="Numero de parcelas"
                  label="Numero de Parcelas"
                  error={!!transactionArea.errors.totalParcelas}
                  helperText={transactionArea.errors.totalParcelas?.message}
                />
                <TextField
                  {...transactionArea.register("parcelaAtual")}
                  type="text"
                  placeholder="Parcela Atual"
                  label="Parcela Atual"
                  error={!!transactionArea.errors.parcelaAtual}
                  helperText={transactionArea.errors.parcelaAtual?.message}
                />
                </>
                

                )}
                <FormControl variant="outlined">
                  <InputLabel id="Tipo de Conta">Status</InputLabel>
                  <Select
                    label="tipoconta"
                    labelId="tipoconta"
                    defaultValue={""}
                    {...transactionArea.register("tipoConta")}
                  >
                    <MenuItem value={"INDIVIDUAL"}>INDIVIDUAL</MenuItem>
                    <MenuItem value={"FAMILIAR"}>FAMILIAR</MenuItem>
                  </Select>
                </FormControl>
                <TextField
                  {...transactionArea.register("formaDePagamento")}
                  type="text"
                  placeholder="Forma de pagamento"
                  label="Forma de pagamento"
                />
                <FormControl variant="outlined">
                  <InputLabel id="status">Status</InputLabel>
                  <Select
                    label="status"
                    labelId="status"
                    defaultValue={""}
                    {...transactionArea.register("status")}
                  >
                    <MenuItem value={"PAGO"}>PAGO</MenuItem>
                    <MenuItem value={"PENDENTE"}>PENDENTE</MenuItem>
                  </Select>
                </FormControl>
                <div className="mx-auto col-start-1 col-end-3">
                  <Button variant="contained" type="submit">
                    Enviar
                  </Button>
                </div>
              </form>
            </div>
          </div>
          <div>
            {transactionArea.getTransactions.map((i, index) => (
              <TransactionComponent
                key={index}
                name={i.name}
                valorTotal={i.total}
                status={i.status}
                formaPagamento={i.formaDePagamento}
              ></TransactionComponent>
            ))}
          </div>
        </div>
      )}
    </>
  );
};
export default TransactionArea;

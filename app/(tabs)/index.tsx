import React from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';
import { Box } from '@/components/ui/box';
import { Heading  } from '@/components/ui/heading';
import { LineChart } from "react-native-gifted-charts";
import {
  Accordion,
  AccordionItem,
  AccordionHeader,
  AccordionTrigger,
  AccordionTitleText,
  AccordionContentText,
  AccordionIcon,
  AccordionContent,
} from "@/components/ui/accordion"
import { Divider } from "@/components/ui/divider"
import { ChevronUpIcon, ChevronDownIcon } from "@/components/ui/icon"

const chartdata=[
  { value: 50 }, 
  { value: 80 }, 
  { value: 30 }, 
  { value: 50 }, 
  { value: 15 }, 
  { value: 10 }, 
  { value: 5 }, 
  { value: 120 } 
]

const loansdata = [
  {
    id: 'a',
    nombre: 'Préstamo Personal',
    monto: 5000,
    fecha: '2024-01-15',
    moneda: 'USD',
    descripcion: 'Préstamo personal para gastos médicos con tasa preferencial',
    rate: 12.5
  },
  {
    id: 'b', 
    nombre: 'Préstamo Hipotecario',
    monto: 150000,
    fecha: '2023-12-01',
    moneda: 'USD',
    descripcion: 'Financiamiento para compra de vivienda a 20 años',
    rate: 8.75
  },
  {
    id: 'c',
    nombre: 'Préstamo Automotriz',
    monto: 25000,
    fecha: '2024-02-10',
    moneda: 'USD', 
    descripcion: 'Crédito para vehículo nuevo con seguro incluido',
    rate: 9.99
  },
  {
    id: 'd',
    nombre: 'Préstamo de Negocios',
    monto: 75000,
    fecha: '2024-01-20',
    moneda: 'USD',
    descripcion: 'Capital de trabajo para expansión de negocio',
    rate: 11.25
  },
  {
    id: 'e',
    nombre: 'Préstamo Educativo',
    monto: 35000,
    fecha: '2024-03-01',
    moneda: 'USD',
    descripcion: 'Financiamiento para estudios de postgrado',
    rate: 7.5
  },
  {
    id: 'f',
    nombre: 'Préstamo de Consolidación',
    monto: 45000,
    fecha: '2024-02-15',
    moneda: 'USD',
    descripcion: 'Unificación de deudas existentes',
    rate: 13.75
  },
  {
    id: 'g',
    nombre: 'Préstamo PyME',
    monto: 100000,
    fecha: '2024-01-05',
    moneda: 'USD',
    descripcion: 'Financiamiento para pequeña empresa',
    rate: 10.5
  },
  {
    id: 'h',
    nombre: 'Préstamo de Renovación',
    monto: 15000,
    fecha: '2024-03-10',
    moneda: 'USD',
    descripcion: 'Mejoras y renovaciones del hogar',
    rate: 9.25
  },
  {
    id: 'i',
    nombre: 'Préstamo Comercial',
    monto: 200000,
    fecha: '2024-02-01',
    moneda: 'USD',
    descripcion: 'Financiamiento para proyecto comercial',
    rate: 8.99
  },
  {
    id: 'j',
    nombre: 'Microcrédito',
    monto: 2500,
    fecha: '2024-03-15',
    moneda: 'USD',
    descripcion: 'Préstamo para microemprendimiento',
    rate: 15.5
  }
]

export default function HomeScreen() {
  return (
    <ScrollView>
      <Box 
        style={styles.headerStyle} 
        className='h-96'
      >
        <Heading
          style={styles.headerText}
          size='3xl'
        >
          Prestamos
        </Heading>
      </Box>

      <Box className="p-5 -mt-40">
        <Box className="bg-white rounded-xl shadow-md p-4 mb-5">
          <LineChart
            data={chartdata}
            curved={true}
            areaChart={true}
            color="#2196F3"
            startFillColor="#2196F3"
            endFillColor="rgba(33, 150, 243, 0.1)"
            startOpacity={0.8}
            endOpacity={0.2}
            spacing={40}
            thickness={2}
          />
        </Box>

        <Box className="bg-white rounded-xl shadow-md p-4 mb-5">
          <Accordion
            size="md"
            variant="filled"
            type="single"
            isCollapsible={true}
            isDisabled={false}
          >
            {loansdata.map((prestamo) => (
              <React.Fragment key={prestamo.id}>
                <AccordionItem value={prestamo.id}>
                  <AccordionHeader>
                    <AccordionTrigger>
                      {({ isExpanded }) => {
                        return (
                          <Box className="flex flex-row items-center">
                            <AccordionTitleText>
                              {prestamo.nombre}
                            </AccordionTitleText>
                            <Box className="flex-row items-center">
                              <Text className="font-bold">
                                {prestamo.moneda} {prestamo.monto.toLocaleString()} {' '}
                              </Text>
                              {isExpanded ? (
                                <AccordionIcon as={ChevronUpIcon} />
                              ) : (
                                <AccordionIcon as={ChevronDownIcon} />
                              )}
                            </Box>
                          </Box>
                        )
                      }}
                    </AccordionTrigger>
                  </AccordionHeader>
                  <AccordionContent>
                    <AccordionContentText>
                      Fecha: {prestamo.fecha}{'\n'}
                      Tasa: {prestamo.rate}%{'\n'}
                      Descripción: {prestamo.descripcion}
                    </AccordionContentText>
                  </AccordionContent>
                </AccordionItem>
                {prestamo.id !== 'j' && <Divider />}
              </React.Fragment>
            ))}
          </Accordion>
        </Box>
      </Box>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  headerStyle: {
    backgroundColor: '#7064f1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerText: {
    color: '#fff',
    marginBottom: 50,
  }
});

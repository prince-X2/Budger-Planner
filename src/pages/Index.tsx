
import React, { useState } from 'react';
import { BudgetProvider } from '@/context/BudgetContext';
import Header from '@/components/Header';
import Summary from '@/components/Summary';
import TransactionList from '@/components/TransactionList';
import TransactionForm from '@/components/TransactionForm';
import { Button } from "@/components/ui/button";
import { 
  Dialog, 
  DialogContent, 
  DialogDescription, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger,
  DialogClose
} from "@/components/ui/dialog";
import { Plus } from 'lucide-react';

const Index = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  
  return (
    <BudgetProvider>
      <div className="min-h-screen flex flex-col items-center">
        <div className="w-full max-w-6xl mx-auto px-4 pb-20">
          <Header />
          
          <main className="space-y-6 mt-2">
            {/* Summary section */}
            <Summary className="mt-4" type="transactions" />
            
            <TransactionList />
          </main>

          {/* Add new transaction/lending button */}
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                className="fixed bottom-6 right-6 shadow-lg z-10 h-14 w-14 rounded-full flex items-center justify-center"
              >
                <Plus className="h-6 w-6" />
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>Add Transaction</DialogTitle>
                <DialogDescription>
                  Add a new income or expense to your budget.
                </DialogDescription>
              </DialogHeader>
              <TransactionForm 
                inDialog 
                onSuccess={() => setIsDialogOpen(false)} 
              />
            </DialogContent>
          </Dialog>

          {/* Copyright text */}
          <div className="text-center mt-12 text-sm text-gray-500 opacity-30">
            A Budget Planner app by Prince X2
          </div>
        </div>
      </div>
    </BudgetProvider>
  );
};

export default Index;

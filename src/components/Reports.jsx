import React, { useMemo } from 'react';
import { useTransactions } from '../hooks/useTransactions';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { TransactionStatus } from '../types';
import { TrendingUp, BarChart3, PieChart as PieChartIcon, Calendar } from 'lucide-react';
import { LabelList } from 'recharts';
import { calculateLoanTermSummary, formatCurrency as formatCurrencyFromConstants } from '../constants';
import { useTranslation } from "react-i18next";

const Reports = () => {
  const { t } = useTranslation();

  const formatCurrency = (value) => {
    try {
      return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
    } catch (e) {
      return `₹${Math.round(value).toLocaleString('en-IN')}`;
    }
  };



  const { transactions } = useTransactions();

  const monthlySummary = useMemo(() => {
    const data = {};
    transactions.forEach(t => {
      const month = new Date(t.startDate).toLocaleString('default', { month: 'short', year: '2-digit' });
      if (!data[month]) {
        data[month] = { lent: 0, received: 0 };
      }
      data[month].lent += t.amount;
      t.payments.forEach(p => {
        const paymentMonth = new Date(p.date).toLocaleString('default', { month: 'short', year: '2-digit' });
        if (!data[paymentMonth]) {
          data[paymentMonth] = { lent: 0, received: 0 };
        }
        data[paymentMonth].received += p.amount;
      });
    });

    return Object.keys(data)
      .map(month => ({
        name: month,
        'Money Lent': data[month].lent,
        'Money Received': data[month].received,
      }))
      .sort((a, b) => new Date('1 ' + a.name) - new Date('1 ' + b.name));
  }, [transactions]);

  // const statusSummary = useMemo(() => {
  //   const data = {
  //     [TransactionStatus.Paid]: 0,
  //     [TransactionStatus.Pending]: 0,
  //     [TransactionStatus.Overdue]: 0,
  //   };
  //   transactions.forEach(t => {
  //     data[t.status]++;
  //   });
  //   return [
  //     { name: 'Receive', value: data[TransactionStatus.Paid] },
  //     { name: 'Pending', value: data[TransactionStatus.Pending] },
  //     { name: 'Overdue', value: data[TransactionStatus.Overdue] },
  //   ].filter(d => d.value > 0);
  // }, [transactions]);


  const statusAmountSummary = useMemo(() => {
    // initialize totals
    let totalReceived = 0;    // total paid amounts across all loans (money collected)
    let totalPendingAmount = 0; // total outstanding across all loans (lent + interest - paid)
    let totalOverdueAmount = 0; // portion of outstanding that is overdue

    const today = new Date();

    transactions.forEach(t => {
      // sum of payments done for this transaction
      const paidAmount = (t.payments || []).reduce((s, p) => s + (p.amount || 0), 0);

      // calculate loan totals using your helper (if available)
      // summary.totalPayable should be principal + totalInterest, else fallback to t.amount
      let summary = { totalPayable: t.amount || 0, totalInterest: 0 };
      try {
        summary = calculateLoanTermSummary(
          t.amount || 0,
          t.interestRate || 0,
          t.interestType,
          t.interestPeriod,
          t.startDate,
          t.dueDate
        ) || summary;
      } catch (e) {
        // if calculateLoanTermSummary not available or errors, fallback
      }

      const totalPayable = summary.totalPayable || (t.amount || 0);
      const outstanding = Math.max(0, totalPayable - paidAmount);

      totalReceived += paidAmount;
      totalPendingAmount += outstanding;

      // If dueDate is present and before today and loan not fully paid, count it as overdue portion
      if (t.dueDate) {
        const dueDate = new Date(t.dueDate);
        if (dueDate < today && outstanding > 0 && (t.status === 'Pending' || t.status === 'Overdue')) {
          totalOverdueAmount += outstanding;
        }
      }
    });

    // Build array for Pie (only include entries with > 0)
    const arr = [
      { name: 'Receive', value: totalReceived },
      { name: 'Pending', value: totalPendingAmount },
      { name: 'Overdue', value: totalOverdueAmount }
    ].filter(d => d.value > 0);

    return { arr, totals: { totalReceived, totalPendingAmount, totalOverdueAmount } };
  }, [transactions]);




  // Quick Stats
  const stats = useMemo(() => {
    const totalLent = transactions.reduce((sum, t) => sum + t.amount, 0);
    const totalReceived = transactions.reduce((sum, t) => {
      return sum + t.payments.reduce((paySum, p) => paySum + p.amount, 0);
    }, 0);
    const totalPending = totalLent - totalReceived;
    const activeLoans = transactions.filter(t => t.status === 'Pending' || t.status === 'Overdue').length;

    return { totalLent, totalReceived, totalPending, activeLoans };
  }, [transactions]);

  const COLORS = {
    Receive: '#059669',
    Pending: '#f59e0b',
    Overdue: '#ef4444',
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-emerald-200">
          <p className="text-sm font-semibold text-gray-800">{payload[0].payload.name}</p>
          {payload.map((entry, index) => (
            <p key={index} className="text-xs" style={{ color: entry.color }}>
              {entry.name}: ₹{entry.value.toLocaleString('en-IN')}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br   md:p-4 pb-4">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Header */}
        <div className="mb-2">
          <div className="flex items-center gap-3 mb-1">
            <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-xl text-white">
              <BarChart3 size={28} />
            </div>
            <h1 className="text-3xl font-bold text-gray-800">{t("reports.title")}</h1>
          </div>
          <h3 className="text-gray-600">{t("reports.subtitle")}</h3>
        </div>

        {/* Quick Stats Grid */}
        {/* <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4 ">
          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 px-6 py-1 hover:shadow-xl transition-all duration-300 hover:scale-105 animate-slideIn">
            <div className="flex items-center justify-between ">
              <h4 className="text-xs font-semibold text-gray-600">Total Lent</h4>
              <div className="p-1 mt-1 ml-2 bg-emerald-100 rounded-lg">
                <TrendingUp size={18} className="text-emerald-600" />
              </div>
            </div>
            <p className="text-sm font-bold text-gray-900">₹{(stats.totalLent).toFixed(1)}</p>
            <p className="text-xs text-gray-500 mt-1">{transactions.length} total loans</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 px-6 py-1 hover:shadow-xl transition-all duration-300 hover:scale-105 animate-slideIn animation-delay-100">
            <div className="flex items-center justify-between ">
              <h4 className="text-xs font-semibold text-gray-600">Amount Received</h4>
              <div className="p-1 bg-teal-100 rounded-lg">
                <TrendingUp size={18} className="text-teal-600" />
              </div>
            </div>
            <p className="text-sm font-bold text-gray-900">₹{(stats.totalReceived).toFixed(1)}</p>
            <p className="text-xs text-gray-500 mt-1">Payments collected</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-amber-100 px-6 py-1 hover:shadow-xl transition-all duration-300 hover:scale-105 animate-slideIn animation-delay-200">
            <div className="flex items-center justify-between ">
              <h4 className="text-xs font-semibold text-gray-600">Pending Dues</h4>
              <div className="p-1  bg-amber-100 rounded-lg">
                <Calendar size={18} className="text-amber-600" />
              </div>
            </div>
            <p className="text-sm font-bold text-gray-900">₹{(stats.totalPending).toFixed(1)}</p>
            <p className="text-xs text-gray-500 mt-1">Outstanding amount</p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg border border-emerald-100 px-6 py-1 hover:shadow-xl transition-all duration-300 hover:scale-105 animate-slideIn animation-delay-300">
            <div className="flex items-center justify-between ">
              <h4 className="text-xs font-semibold text-gray-600">Active Loans</h4>
              <div className="p-1 bg-emerald-100 rounded-lg">
                <BarChart3 size={18} className="text-emerald-600" />
              </div>
            </div>
            <p className="text-sm font-bold text-gray-900">{stats.activeLoans}</p>
            <p className="text-xs text-gray-500 mt-1">In progress</p>
          </div>
        </div> */}

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-0 gap-6">

          {/* Monthly Summary - Takes 2 columns */}
          <div className="lg:col-span-2 bg-white rounded-2xl shadow-lg border border-emerald-100 overflow-hidden animate-slideIn animation-delay-100">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-5 flex items-center gap-3">
              <div className="p-2 bg-emerald-500 text-white rounded-lg">
                <BarChart3 size={20} />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-800">{t("reports.monthlySummary")}</h3>
                <p className="text-xs text-gray-600">{t("reports.monthlySub")}</p>
              </div>
            </div>

            <div className="p-6">
              {monthlySummary.length > 0 ? (
                <ResponsiveContainer width="100%" height={350}>
                  <BarChart
                    data={monthlySummary}
                    margin={{ top: 20, right: 30, left: 20, bottom: 0 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis
                      dataKey="name"
                      stroke="#9ca3af"
                      style={{ fontSize: '12px', fontWeight: 500 }}
                    />
                    <YAxis
                      tickFormatter={value => `₹${Number(value) / 1000}k`}
                      stroke="#9ca3af"
                      style={{ fontSize: '12px' }}
                    />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend
                      wrapperStyle={{ paddingTop: '10px' }}
                      iconType="circle"
                      align="left"
                      verticalAlign="bottom"
                    />
                    <Bar dataKey="Money Lent" fill="#059669" radius={[8, 8, 0, 0]}>
                      <LabelList dataKey="Money Lent" position="top" style={{ fontSize: '11px', fill: '#059669', fontWeight: 600 }} />
                    </Bar>
                    <Bar dataKey="Money Received" fill="#14b8a6" radius={[8, 8, 0, 0]}>
                      <LabelList dataKey="Money Received" position="top" style={{ fontSize: '11px', fill: '#14b8a6', fontWeight: 600 }} />
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-80 flex items-center justify-center text-gray-500">
                  <p>No transaction data available</p>
                </div>
              )}
            </div>
          </div>

          {/* Status Overview - Takes 1 column */}
          <div className="bg-white rounded-2xl shadow-lg border px-1 border-emerald-100 overflow-hidden animate-slideIn animation-delay-200">
            <div className="bg-gradient-to-r from-emerald-50 to-teal-50 border-b border-emerald-200 px-6 py-1 flex items-center gap-3">
              <div className="p-3 bg-teal-500 text-white rounded-lg">
                <PieChartIcon size={18} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{t("reports.loanStatus")}</h3>
                <p className="text-md text-gray-600">{t("reports.currentStats")}</p>
              </div>
            </div>

            {/* <div className="p-2 ">
              {statusSummary.length > 0 ? (
                <ResponsiveContainer width="100%" height={320} >
               


                  <PieChart>
                    <Pie
                      data={statusSummary}
                      cx="50%"
                      cy="50%"
                      labelLine={false}
                      label={false}  
                      outerRadius={70}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusSummary.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => [`${value} loans`, 'Count']}
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      formatter={(value) => value}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-80 flex items-center justify-center text-gray-500">
                  <p>No status data available</p>
                </div>
              )}

              <div className="mt-4 space-y-2 border-t border-gray-200 p-3">
                {statusSummary.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[item.name] }}
                      />
                      <span className="text-gray-700 font-medium">{item.name}</span>
                    </div>
                    <span className="font-bold text-gray-900">{item.value}</span>
                  </div>
                ))}
              </div>
            </div> */}

            {/* Status Overview - Pie (amount based) */}
            <div className="p-2 ">
              {statusAmountSummary.arr.length > 0 ? (
                <ResponsiveContainer width="100%" height={320} >
                  <PieChart>
                    <Pie
                      data={statusAmountSummary.arr}
                      cx="50%"
                      cy="45%"
                      labelLine={false}
                      label={false}
                      outerRadius={90}
                      fill="#8884d8"
                      dataKey="value"
                    >
                      {statusAmountSummary.arr.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
                      ))}
                    </Pie>
                    <Tooltip
                      formatter={(value) => [formatCurrency(value), 'Amount']}
                      contentStyle={{
                        backgroundColor: '#fff',
                        border: '1px solid #e5e7eb',
                        borderRadius: '8px',
                        fontSize: '12px'
                      }}
                    />
                    {/* keep the small legend (optional) */}
                    <Legend
                      verticalAlign="bottom"
                      height={36}
                      formatter={(value) => value}
                    />
                  </PieChart>
                </ResponsiveContainer>
              ) : (
                <div className="h-80 flex items-center justify-center text-gray-500">
                  <p>No status data available</p>
                </div>
              )}

              {/* Custom Legend / Amounts below the chart */}
              <div className="mt-4 space-y-2 border-t border-gray-200 p-3">
                {statusAmountSummary.arr.map((item) => (
                  <div key={item.name} className="flex items-center justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: COLORS[item.name] }}
                      />
                      <span className="text-gray-700 font-medium">{item.name}</span>
                    </div>
                    <span className="font-bold text-gray-900">{formatCurrency(item.value)}</span>
                  </div>
                ))}

                {/* Optional: show grand totals or Pending as percent of lent */}
                <div className="pt-2 text-sm text-gray-500">
                  <div>{t("reports.totalLent")}: <span className="font-semibold">{formatCurrency(stats.totalLent)}</span></div>
                  {/* <div>Collection Rate: <span className="font-semibold">{stats.totalLent > 0 ? Math.round((stats.totalReceived / stats.totalLent) * 100) : 0}%</span></div> */}
                </div>
              </div>
            </div>



          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-200 animate-slideIn animation-delay-300">
            <h4 className="text-sm font-semibold text-emerald-900 mb-2">{t("reports.receive")}</h4>
            <p className="text-3xl font-bold text-emerald-700 mb-1">
              {stats.totalLent > 0 ? Math.round((stats.totalReceived / stats.totalLent) * 100) : 0}%
            </p>
            <p className="text-xs text-emerald-600">{t("reports.receivedOfTotal")}</p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200 animate-slideIn animation-delay-300">
            <h4 className="text-sm font-semibold text-amber-900 mb-2">{t("reports.pending")}</h4>
            <p className="text-3xl font-bold text-amber-700 mb-1">
              {stats.totalLent > 0 ? Math.round((stats.totalPending / stats.totalLent) * 100) : 0}%
            </p>
            <p className="text-xs text-amber-600">{t("reports.outstandingOfTotal")}</p>
          </div>

          <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-2xl p-6 border border-teal-200 animate-slideIn animation-delay-300">
            <h4 className="text-sm font-semibold text-teal-900 mb-2">{t("reports.overdue")}</h4>
            <p className="text-3xl font-bold text-teal-700 mb-1">
              ₹{transactions.length > 0 ? (stats.totalLent / transactions.length / 10000).toFixed(1) : 0}K
            </p>
            <p className="text-xs text-teal-600">{t("reports.perTransaction")}</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-slideIn {
          animation: slideIn 0.5s ease-out;
        }

        .animation-delay-100 {
          animation-delay: 0.1s;
        }

        .animation-delay-200 {
          animation-delay: 0.2s;
        }

        .animation-delay-300 {
          animation-delay: 0.3s;
        }
      `}</style>
    </div>
  );
};

export default Reports;

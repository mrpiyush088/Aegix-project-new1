"use client";

import { motion } from "framer-motion";
import { History, Globe, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const scanHistory = [
  { url: "https://secure-node.io", score: 92, status: "A", time: new Date(Date.now() - 1000 * 60 * 60 * 24) },
  { url: "https://api-prod-v2.net", score: 45, status: "D", time: new Date(Date.now() - 1000 * 60 * 60 * 48) },
  { url: "https://my-startup-site.com", score: 78, status: "B", time: new Date(Date.now() - 1000 * 60 * 60 * 72) },
];

export function ScannerHistory() {
  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-white/90 flex items-center gap-2">
          <History className="h-4 w-4 text-aegis-cyan" />
          Recent Security Scans
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-aegis-border/50">
              <TableHead className="text-muted-foreground">Domain</TableHead>
              <TableHead className="text-muted-foreground text-center">Score</TableHead>
              <TableHead className="text-muted-foreground">Date</TableHead>
              <TableHead className="text-right text-muted-foreground">Report</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {scanHistory.map((scan) => (
              <TableRow key={scan.url} className="border-aegis-border/20 hover:bg-aegis-cyan/5 transition-colors">
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Globe className="h-3 w-3 text-muted-foreground" />
                    <span className="text-sm font-medium text-white/80">{scan.url}</span>
                  </div>
                </TableCell>
                <TableCell className="text-center">
                   <Badge className={`text-[10px] font-bold h-5 ${
                     scan.score >= 80 ? 'bg-aegis-cyan/20 text-aegis-cyan border-aegis-cyan/30' :
                     scan.score >= 60 ? 'bg-amber-500/20 text-amber-500 border-amber-500/30' :
                     'bg-destructive/20 text-destructive border-destructive/30'
                   }`}>
                      {scan.score}/100
                   </Badge>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">
                  {format(scan.time, "MMM dd, yyyy")}
                </TableCell>
                <TableCell className="text-right">
                   <button className="text-xs text-aegis-cyan hover:underline font-bold flex items-center gap-1 ml-auto">
                     VIEW <ArrowRight className="h-3 w-3" />
                   </button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

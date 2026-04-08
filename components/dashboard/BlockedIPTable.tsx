"use client";

import { motion } from "framer-motion";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Unplug } from "lucide-react";

const blockedIps = [
  { ip: "192.168.1.45", reason: "Brute Force", time: "2 mins ago", severity: "high" },
  { ip: "45.12.88.3", reason: "API Abuse", time: "15 mins ago", severity: "medium" },
  { ip: "102.33.1.20", reason: "Path Traversal", time: "1 hour ago", severity: "high" },
  { ip: "8.8.8.8", reason: "DDoS Attempt", time: "3 hours ago", severity: "critical" },
];

export function BlockedIPTable() {
  return (
    <Card className="border-aegis-border bg-aegis-surface/40 backdrop-blur-md">
      <CardHeader>
        <CardTitle className="text-lg font-medium text-white/90">Recently Blocked IPs</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent border-aegis-border/50">
              <TableHead className="text-muted-foreground font-mono">IP Address</TableHead>
              <TableHead className="text-muted-foreground">Reason</TableHead>
              <TableHead className="text-muted-foreground">Time</TableHead>
              <TableHead className="text-right text-muted-foreground">Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {blockedIps.map((row) => (
              <TableRow key={row.ip} className="border-aegis-border/20 hover:bg-aegis-cyan/5 transition-colors">
                <TableCell className="font-mono text-aegis-cyan">{row.ip}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="text-xs border-aegis-border text-foreground/80">
                    {row.reason}
                  </Badge>
                </TableCell>
                <TableCell className="text-xs text-muted-foreground">{row.time}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="sm" className="h-8 text-xs text-aegis-cyan hover:text-aegis-cyan hover:bg-aegis-cyan/10 gap-2">
                    <Unplug className="h-3.5 w-3.5" />
                    Unblock
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

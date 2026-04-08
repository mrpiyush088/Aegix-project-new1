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
import { Unplug, Loader2 } from "lucide-react";
import { useState } from "react";

export interface BlockedIPData {
  ip: string;
  reason: string;
  time: string;
  severity?: string;
}

interface BlockedIPTableProps {
  data: BlockedIPData[];
  onUnblock?: (ip: string) => Promise<void>;
}

export function BlockedIPTable({ data, onUnblock }: BlockedIPTableProps) {
  const [unblockingIp, setUnblockingIp] = useState<string | null>(null);

  const handleUnblock = async (ip: string) => {
    if (!onUnblock) return;
    setUnblockingIp(ip);
    try {
      await onUnblock(ip);
    } finally {
      setUnblockingIp(null);
    }
  };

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
            {data.length === 0 ? (
              <TableRow>
                <TableCell colSpan={4} className="text-center py-8 text-muted-foreground">
                  No active blocks detected.
                </TableCell>
              </TableRow>
            ) : (
              data.map((row) => (
                <TableRow key={row.ip} className="border-aegis-border/20 hover:bg-aegis-cyan/5 transition-colors">
                  <TableCell className="font-mono text-aegis-cyan">{row.ip}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="text-xs border-aegis-border text-foreground/80">
                      {row.reason}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-xs text-muted-foreground">{row.time}</TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => handleUnblock(row.ip)}
                      disabled={unblockingIp === row.ip}
                      className="h-8 text-xs text-aegis-cyan hover:text-aegis-cyan hover:bg-aegis-cyan/10 gap-2"
                    >
                      {unblockingIp === row.ip ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Unplug className="h-3.5 w-3.5" />
                      )}
                      Unblock
                    </Button>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

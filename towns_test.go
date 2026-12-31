package main

import "testing"

func TestStrangersAddressesStayPublic(t *testing.T) {
	for _, a := range []string{"127.0.0.1:80", "10.1.2.3:443", "192.168.1.1:80", "172.16.0.1:80", "169.254.169.254:80", "[::1]:443", "[fd00::1]:443", "[fe80::1]:80", "0.0.0.0:80", "100.64.1.1:80", "[::ffff:127.0.0.1]:80", "[::ffff:10.0.0.1]:80", "224.0.0.1:80", "255.255.255.255:80", "[64:ff9b::7f00:1]:80", "[2002:7f00:1::]:80", "8.8.8.8:22", "8.8.8.8:25", "1.1.1.1:6379"} {
		if publicOnly("tcp", a, nil) == nil {
			t.Error("allowed", a)
		}
	}
	for _, a := range []string{"8.8.8.8:443", "93.184.216.34:80", "[2606:4700::1111]:443", "8.8.8.8:8420"} {
		if err := publicOnly("tcp", a, nil); err != nil {
			t.Error(a, err)
		}
	}
}

# 무작위 벤치마킹

# 개요

**무작위 벤치마킹(randomized benchmarking)** 은 양자 게이트가 평균적으로 얼마나 틀리는지를, 무작위로 고른 게이트 열을 길이별로 실행해 성공 확률이 줄어드는 속도로 재는 방법이다. 큐비트 게이트 하나의 오류를 직접 재려면 상태를 준비하고 측정해야 하는데, 준비와 측정에도 오류가 있어 게이트의 오류와 섞인다.

무작위 벤치마킹은 길이 $m$ 에 대한 성공 확률이 $Ap^m+B$ 꼴로 줄어들게 만들어, 준비와 측정의 오류를 $A,B$ 에 몰아넣고 게이트의 오류를 $p$ 하나로 읽는다.

# 직관

큐비트를 $\vert 0\rangle$ 으로 준비하고 게이트 열을 실행한 뒤 다시 $\vert 0\rangle$ 인지 측정한다. 게이트 열이 오류 없이는 항등이 되게 고르면, 오류가 클수록 측정에서 $\vert 0\rangle$ 이 나올 확률이 작아진다.

$X$ 는 Bloch 구의 $x$ 축 둘레로 $\pi$ 만큼 도는 게이트다. 같은 게이트 $X$ 를 짝수 번 되풀이하면 오류 없이는 항등이다. 그러나 $X$ 가 매번 각 $\varepsilon$ 만큼 더 돌면 $m$ 번 뒤에는 항등에서 각 $m\varepsilon$ 만큼 더 돈 것이 되어, $\vert 0\rangle$ 이 나올 확률은 $\cos^2(m\varepsilon/2)$ 이다. 실패 확률 $1-\cos^2(m\varepsilon/2)$ 은 $m\varepsilon$ 이 작을 때 $m^2\varepsilon^2/4$ 정도이므로, 오류가 $m$ 에 대해 지수가 아니라 제곱으로 쌓인다. 덜 도는 오류와 더 도는 오류가 번갈아 생기면 이번에는 서로 지워져 확률이 거의 줄지 않는다. 게이트 하나를 되풀이하면 확률이 오류의 종류에 따라 다른 꼴로 변해 오류율 하나로 읽을 수 없다.

그래서 매번 다른 게이트를 Clifford 군에서 무작위로 고르고, 마지막에 그 곱의 역원을 붙여 전체를 항등으로 만든다. 게이트를 무작위로 뽑으면 오류가 상태를 어느 쪽으로 미는지가 매번 달라지고, 그 방향이 모든 쪽으로 고르게 흩어진다. 그래서 평균을 내면 어떤 오류든 상태를 일정 확률로 완전히 섞는 오류처럼 작용한다. 그러면 성공 확률이 $m$ 에 대해 지수로 줄어든다.

# 정의

## 탈분극 채널과 평균 충실도

$d$ 차원에서 다음 [양자 채널](quantum-channels.md)을 **탈분극 채널(depolarizing channel)** 이라 하고 $p$ 를 그 탈분극 매개변수라 한다.

$$
\Lambda_p(\rho)=p\rho+(1-p)\frac Id
$$

채널 $\Lambda$ 의 **평균 충실도(average gate fidelity)** 는 순수 상태 $\psi$ 에 대한 $\langle\psi,\Lambda(\psi\psi^\ast)\psi\rangle$ 의 구면 평균이다. $\Lambda\_p$ 의 평균 충실도는 $p+\tfrac{1-p}d$ 이고, $1$ 에서 이를 뺀 $r=\tfrac{(d-1)(1-p)}d$ 를 **평균 오류율(average error rate)** 이라 한다. 큐비트에서 $p=0.99$ 이면 $r=0.005$ 다.

## 유니터리 설계

유한 개의 유니터리 $U\_1,\dots,U\_K$ 가 $U$ 의 성분에 대해 $t$ 차, 켤레 성분에 대해 $t$ 차인 모든 다항식의 평균을 [Haar 측도](haar-measure.md) 평균과 같게 하면 **유니터리 t-설계(unitary t-design)** 라 한다. 유니터리 $2$-설계로 상태 하나를 옮긴 상태들은 [복소 사영 설계](complex-projective-designs.md)의 $2$-설계를 이룬다. 큐비트 $n$ 개의 상태 공간은 $d=2^n$ 차원이다. [Gottesman–Knill 정리](gottesman-knill.md)의 Clifford 군, 곧 Pauli 행렬의 곱을 켤레로 옮겨 다시 Pauli 행렬의 곱으로 보내는 유니터리의 군은 큐비트 $n$ 개에서 유니터리 $2$-설계다[^1].

## 규약

$m$ 마다 다음을 여러 번 되풀이해 성공 확률의 평균 $F(m)$ 을 얻는다[^2].

1. Clifford 군에서 $C\_1,\dots,C\_m$ 을 고르게 독립으로 뽑는다.
2. $C\_{m+1}=(C\_m\cdots C\_1)^{-1}$ 로 둔다.
3. $\vert 0\rangle$ 을 준비하고 $C\_1,\dots,C\_{m+1}$ 을 차례로 실행한 뒤 $\vert 0\rangle$ 인지 측정한다.

# 성질

## 비틀기

채널을 무작위 유니터리로 앞뒤에서 감싸 평균을 내는 것을 **비틀기(twirling)** 라 한다.

정리. $\Lambda$ 가 채널이고 $\lbrace U\_k\rbrace$ 가 유니터리 $2$-설계이면 다음 평균은 탈분극 채널이다.

$$
\Lambda_T(\rho)=\frac1K\sum_{k=1}^KU_k^\ast\Lambda\bigl(U_k\rho U_k^\ast\bigr)U_k
$$

증명의 요지. 이 평균은 $U\_k$ 의 성분에 대해 $2$ 차, 켤레 성분에 대해 $2$ 차인 식의 평균이므로 Haar 측도 평균과 같고, Haar 측도로 비튼 채널은 탈분극 채널이다[^3]. 그 까닭은 다음과 같다. Haar 평균은 모든 유니터리와 교환하는 채널이다. 행렬 공간은 항등의 배수와 대각합 $0$ 인 행렬의 두 기약 부분공간으로 나뉘므로, 이 채널은 각 부분공간에서 상수배로 작용한다. 대각합을 보존하므로 항등 부분공간의 상수는 $1$ 이고, 대각합 $0$ 부분공간의 상수가 $p$ 다.

채널을 비틀어도 평균 충실도는 그대로다. 평균 충실도는 순수 상태 전체에 대한 평균인데, 비틀기는 상태를 유니터리로 옮긴 뒤 같은 평균을 다시 내는 것이기 때문이다. 그래서 비튼 채널의 $p$ 로 구한 $r$ 이 $\Lambda$ 자신의 평균 오류율이다.

## 지수 감소

정리. 각 게이트 뒤의 오류 채널 $\Lambda$ 가 게이트에 의존하지 않으면, $m$ 에 의존하지 않는 상수 $A,B$ 가 있어서 다음이 성립한다[^2].

$$
F(m)=Ap^m+B
$$

$p$ 는 $\Lambda$ 를 비튼 탈분극 채널의 매개변수다. $A$ 와 $B$ 에는 준비한 상태와 측정의 오류, 그리고 마지막 게이트 $C\_{m+1}$ 뒤의 오류만 들어간다[^2].

증명의 요지. $D\_j=C\_j\cdots C\_1$ 로 두면 $C\_j=D\_jD\_{j-1}^{-1}$ 이고 $C\_{m+1}=D\_m^{-1}$ 이다. $C\_1,\dots,C\_m$ 이 고르게 독립이면 $D\_1,\dots,D\_m$ 도 고르게 독립이다. 게이트 열 전체를 $D\_j$ 로 다시 쓰면 $j$ 번째 오류 채널 $\Lambda$ 가 $D\_j^{-1}$ 과 $D\_j$ 사이에 끼므로, 평균을 내면 앞의 오류 $m$ 개가 저마다 비틀어져 탈분극 채널 $\Lambda\_p$ 가 된다. 마지막 $C\_{m+1}$ 뒤의 $\Lambda$ 는 비틀리지 않는다. 그래서 준비와 측정에 오류가 없으면 다음이 나온다.

$$
F(m)=\langle 0\vert\Lambda\bigl(\Lambda_p^m(\vert 0\rangle\langle 0\vert)\bigr)\vert 0\rangle
$$

여기에 $\Lambda\_p^m(\rho)=p^m\rho+(1-p^m)I/d$ 를 넣으면 $Ap^m+B$ 꼴이다.

준비와 측정에 오류가 없고 $\Lambda$ 자체가 탈분극 채널 $\Lambda\_p$ 이면 $F(m)=(1-\tfrac1d)p^{m+1}+\tfrac1d$ 이다. 지수가 $m+1$ 인 것은 비틀린 오류 $m$ 개에 마지막 게이트 뒤의 $\Lambda$ 하나가 더해지기 때문이다. 큐비트에서 $p=0.99$, $m=100$ 이면 $F\approx0.68$ 이다.

$A,B$ 는 $m$ 에 의존하지 않으므로, 여러 $m$ 에서 $F(m)$ 을 재어 지수 곡선을 맞추면 $p$ 와 평균 오류율 $r$ 이 준비와 측정의 오류와 따로 나온다.

# 활용

- 게이트 품질의 비교. 서로 다른 장치의 Clifford 게이트 평균 오류율을 같은 절차로 재어 비교한다. 이 값은 [양자 오류정정부호](quantum-error-correction.md)의 문턱과 흔히 견주는 오류율이다.
- 끼워 넣은 벤치마킹(interleaved randomized benchmarking). 무작위 Clifford 사이마다 재려는 게이트 하나를 끼워 넣고 두 감소율을 비교해 그 게이트의 오류율을 어림한다.

[^1]: C. Dankert, R. Cleve, J. Emerson, E. Livine, "Exact and approximate unitary 2-designs and their application to fidelity estimation", *Physical Review A* 80 (2009), 012304. arXiv:quant-ph/0606161, DOI 10.1103/PhysRevA.80.012304
[^2]: E. Magesan, J. M. Gambetta, J. Emerson, "Scalable and robust randomized benchmarking of quantum processes", *Physical Review Letters* 106 (2011), 180504. arXiv:1009.3639, DOI 10.1103/PhysRevLett.106.180504
[^3]: J. Emerson, R. Alicki, K. Życzkowski, "Scalable noise estimation with random unitary operators", *Journal of Optics B* 7 (2005), S347–S352. arXiv:quant-ph/0503243, DOI 10.1088/1464-4266/7/10/021

# 연관 문서

## 선수지식

- [양자 채널](quantum-channels.md)
- [Gottesman–Knill 정리](gottesman-knill.md)
- [복소 사영 설계](complex-projective-designs.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #information_theory #group_theory

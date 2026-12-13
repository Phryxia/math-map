# 네트워크 위의 감염 모형

# 개요

**네트워크 위의 감염 모형(epidemics on networks)** 은 사람을 정점, 접촉을 간선으로 둔 그래프 위에서 병이 이웃으로만 옮는 [SIR 모형](sir-model.md)이다. 두 도시의 주민이 평균 $3$ 명과 접촉하는 것은 같은데, 한 도시는 모두가 정확히 $3$ 명과 만나고 다른 도시는 절반이 $1$ 명, 절반이 $5$ 명과 만난다. 같은 병이 두 도시에 들어왔을 때 큰 유행이 되는지가 이 모형의 물음이다.

네트워크 위의 감염 모형은 병이 지나간 간선만 남긴 그래프를 [침투](percolation.md)로 보고, 평균 접촉 수 대신 이웃의 이웃 수로 유행의 문턱을 정한다.

# 직관

감염자가 회복하기 전에 이웃 한 명에게 병을 옮길 확률을 $0.35$ 라 하자. 병을 옮겨 받은 사람은 자기를 감염시킨 사람을 뺀 나머지 이웃에게 다시 옮길 수 있다. 그러므로 감염자 한 명이 새로 만드는 감염자 수의 평균은 $0.35$ 에 "감염된 사람의 나머지 이웃 수" 의 평균을 곱한 값이다.

모두가 $3$ 명과 만나는 도시에서 나머지 이웃은 늘 $2$ 명이고, 평균 새 감염은 $0.35\cdot 2=0.7$ 이다. $1$ 보다 작으므로 유행은 저절로 끝난다.

절반이 $1$ 명, 절반이 $5$ 명과 만나는 도시에서는 병이 간선을 따라 오므로 이웃이 많은 사람이 더 자주 감염된다. 두 사람을 한 쌍으로 보면 간선의 끝은 $1+5=6$ 개이고 그 가운데 $5$ 개가 이웃 $5$ 명인 사람에게 있으므로, 감염된 사람은 확률 $5/6$ 로 나머지 이웃이 $4$ 명이고 확률 $1/6$ 로 $0$ 명이다. 나머지 이웃 수의 평균은 $\tfrac56\cdot 4+\tfrac16\cdot 0=10/3$ 이고 평균 새 감염은 $0.35\cdot 10/3\approx 1.17$ 이다. $1$ 보다 크므로 큰 유행이 날 수 있고, 아래 성질 절의 방정식을 풀면 주민의 약 26% 가 걸린다.

# 정의

## 그래프 위의 SIR 모형

[그래프](graphs.md) $G$ 의 정점마다 감염될 수 있음, 감염됨, 회복함 가운데 한 상태가 있다. 감염된 정점은 감염 기간 동안 감염될 수 있는 이웃 각각에게 독립으로 병을 옮기고, 감염 기간이 끝나면 회복한다. 회복한 정점은 다시 걸리지 않는다. 이 과정을 **그래프 위의 SIR 모형** 이라 한다[^1].

## 전파 확률

감염된 정점이 회복하기 전에 한 이웃에게 병을 옮길 확률 $T$ 를 **전파 확률(transmissibility)** 이라 한다. 간선마다 세기 $\beta$ 로 옮기고 세기 $\gamma$ 로 회복하면 두 지수분포 시간 가운데 옮기는 쪽이 먼저 올 확률이므로 $T=\beta/(\beta+\gamma)$ 다. 직관 절에서는 $T=0.35$ 다.

# 성질

## 변 침투와의 대응

정리. 감염 기간이 모든 정점에서 같은 상수이면, 한 정점에서 시작한 유행이 결국 감염시키는 정점의 집합은 확률 $T$ 의 변 침투에서 그 정점의 클러스터와 같은 분포다[^1].

증명의 요지. 감염 기간이 상수 $\tau$ 이면 간선마다 병이 지나가는지가 그 간선의 전파 시각에만 달려 있으므로, 간선마다 서로 독립인 사건이 된다. 세기 $\beta$ 의 전파가 $\tau$ 안에 올 확률이므로 이때 $T=1-e^{-\beta\tau}$ 다. 이 사건이 일어난 간선을 열린 간선으로 둔다. 감염은 열린 간선을 따라 퍼지고, 시작점에서 열린 간선으로 닿는 정점이 정확히 감염되는 정점이다.

감염 기간이 무작위이면 한 정점에서 나가는 간선들이 같은 감염 기간을 공유한다. 기간이 길게 뽑힌 감염자는 여러 이웃에게 함께 옮기기 쉬우므로 간선들이 서로 독립이 아니고, 이 대응은 그대로 성립하지 않는다.

## 유행의 문턱

정리. 차수 분포가 $(p_k)$ 인 [구성 모형](configuration-model.md)에서 $n\to\infty$ 이면, 다음이 성립할 때만 확률이 양수인 큰 유행이 생긴다[^1].

$$
T\nu\gt 1,\qquad \nu=\frac{\mathbb E\lbrack D(D-1)\rbrack}{\mathbb E\lbrack D\rbrack}
$$

증명의 요지. 구성 모형에서 간선의 끝 하나를 무작위로 고르면 그 끝이 차수 $k$ 인 정점에 있을 확률은 $kp_k/\mathbb E\lbrack D\rbrack$ 다. 그 정점의 나머지 이웃 수 $k-1$ 의 분포를 초과 차수 분포라 하고, 평균은 다음과 같다.

$$
\begin{aligned}
\sum_k(k-1)\frac{kp_k}{\mathbb E\lbrack D\rbrack}
&=\frac{\mathbb E\lbrack D(D-1)\rbrack}{\mathbb E\lbrack D\rbrack}=\nu
\end{aligned}
$$

직관 절의 둘째 도시는 $\mathbb E\lbrack D\rbrack=3$, $\mathbb E\lbrack D(D-1)\rbrack=(0+20)/2=10$ 이라 $\nu=10/3$ 이다. 그 가운데 확률 $T$ 로 병이 옮으므로 감염의 전파는 자손 수 평균이 $T\nu$ 인 [분지과정](branching-processes.md)에 가깝다.

모든 사람이 이웃과 고르게 섞이는 SIR 모형의 문턱 $R_0=1$ 은 $\nu$ 대신 평균 접촉 수를 쓴 것이다. 그래프 위에서는 차수의 분산이 클수록 $\nu$ 가 커지고 문턱 $T=1/\nu$ 가 낮아진다. $\mathbb E\lbrack D(D-1)\rbrack=\mathrm{Var}\thinspace D+(\mathbb E\lbrack D\rbrack)^2-\mathbb E\lbrack D\rbrack$ 이므로, 평균 차수를 고정하면 $\nu$ 는 분산에 따라 늘어난다. 직관 절의 두 도시는 평균 차수가 $3$ 으로 같고, 분산이 $0$ 과 $4$ 라서 $\nu$ 가 $2$ 와 $10/3$ 이다.

## 최종 크기

$g_0(x)=\sum_kp_kx^k$ 를 차수의 생성함수라 하자. 초과 차수가 $k-1$ 일 확률이 $kp_k/\mathbb E\lbrack D\rbrack$ 이므로 그 생성함수는 다음과 같다.

$$
\begin{aligned}
g_1(x)
&=\sum_k\frac{kp_k}{\mathbb E\lbrack D\rbrack}x^{k-1}=\frac{g_0'(x)}{g_0'(1)}
\end{aligned}
$$

간선 하나를 따라가서 큰 유행에 닿지 않을 확률을 $u$ 라 하자. 그 간선으로 병이 옮지 않거나(확률 $1-T$), 옮더라도 도착한 정점의 나머지 간선이 모두 큰 유행에 닿지 않아야 한다. 나머지 간선 수가 $k-1$ 이면 그 확률이 $u^{k-1}$ 이고, 초과 차수에 대해 평균하면 $g_1(u)$ 다. 그래서 $u$ 는 다음 방정식의 $\lbrack 0,1\rbrack$ 에서 가장 작은 근이다.

$$
u=1-T+Tg_1(u)
$$

한 정점이 감염되지 않는 것은 그 정점의 간선이 모두 큰 유행에 닿지 않는 것이고, 차수에 대해 평균하면 확률이 $g_0(u)$ 다. 그래서 큰 유행에서 결국 감염되는 비율은 $1-g_0(u)$ 다[^1]. 직관 절의 둘째 도시는 $g_0(x)=(x+x^5)/2$, $g_1(x)=(1+5x^4)/6$ 이고, $u\approx 0.898$ 에서 비율이 약 $0.259$ 다.

## 두꺼운 꼬리의 차수

$p_k$ 가 $k^{-\alpha}$ 에 비례하고 $2\lt\alpha\le 3$ 이면 $\mathbb E\lbrack D\rbrack=\sum k^{1-\alpha}$ 는 유한하고 $\mathbb E\lbrack D^2\rbrack=\sum k^{2-\alpha}$ 는 발산한다. 그래서 $\nu=\infty$ 이므로, 정점이 무한히 많은 극한에서 문턱 $1/\nu$ 가 $0$ 이다. 전파 확률이 아무리 작아도 큰 유행이 생길 수 있다[^2].

# 활용

- 차수가 큰 사람의 예방접종. 문턱이 $\nu$ 로 정해지고 $\nu$ 의 분자에서 차수 $k$ 인 정점은 $k(k-1)$ 만큼 기여하므로, 차수가 큰 정점을 먼저 접종하면 같은 수로 $\nu$ 를 크게 줄인다.
- 지인 접종(acquaintance immunization). 차수를 모를 때는 무작위로 고른 사람이 지목한 지인 한 명을 접종한다. 지인은 간선의 끝이므로 차수에 비례하는 확률로 뽑힌다[^3]. 직관 절의 둘째 도시에서 무작위로 고른 사람의 평균 차수는 $3$ 이지만 지인의 평균 차수는 $\mathbb E\lbrack D^2\rbrack/\mathbb E\lbrack D\rbrack=13/3\approx 4.3$ 이다.
- 컴퓨터 바이러스. 전자우편과 접속 관계의 그래프는 차수의 꼬리가 두꺼워 전파 확률이 작아도 퍼진다.

[^1]: M. E. J. Newman, "Spread of epidemic disease on networks", *Physical Review E* 66 (2002), 016128.
[^2]: Romualdo Pastor-Satorras, Alessandro Vespignani, "Epidemic spreading in scale-free networks", *Physical Review Letters* 86 (2001), 3200–3203.
[^3]: Reuven Cohen, Shlomo Havlin, Daniel ben-Avraham, "Efficient immunization strategies for computer networks and populations", *Physical Review Letters* 91 (2003), 247901.

# 연관 문서

## 선수지식

- [SIR 모형](sir-model.md)
- [구성 모형](configuration-model.md)
- [침투](percolation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #graph_theory #statistics
